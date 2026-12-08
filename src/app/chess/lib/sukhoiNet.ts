// Pure-TypeScript inference for Pawn (github.com/d3xvn/pawn, MIT), an 8-layer chess transformer
// fine-tuned on Sukhoi35's games (chess-bot/Pawn_finetune_Sukhoi35.ipynb). One forward pass per
// move, no search, no ML runtime: the weights are read straight from the .safetensors checkpoint.
// The forward pass mirrors the PyTorch `Pawn` class in that notebook; keep them in step.

export interface PawnConfig {
  dim: number;
  layers: number;
  heads: number;
  mlp_mult: number;
  gab_pool: number;
  gab_hidden: number;
  gab_templates: number;
  policy_dim: number;
  valTop1?: number; // top-1 match on Sukhoi35's 500 most recent games (held out from fine-tuning)
}

export interface SukhoiNet {
  manifest: PawnConfig;
  params: number;
  bytes: number;
  w: Map<string, Float32Array>;
}

export interface MoveScore {
  from: string;
  to: string;
  promotion?: string;
  prob: number;
}

function parseSafetensors(buf: ArrayBuffer) {
  const n = Number(new DataView(buf).getBigUint64(0, true));
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n)));
  const w = new Map<string, Float32Array>();
  let params = 0;
  for (const [name, t] of Object.entries<{ dtype: string; data_offsets: [number, number] }>(header)) {
    if (name === "__metadata__") continue;
    const [a, b] = t.data_offsets;
    const bytes = new Uint8Array(buf, 8 + n + a, b - a).slice().buffer; // copy: offsets aren't aligned
    let out: Float32Array;
    if (t.dtype === "F32") out = new Float32Array(bytes);
    else if (t.dtype === "BF16") {
      const h = new Uint16Array(bytes);
      out = new Float32Array(h.length);
      const u = new Uint32Array(out.buffer);
      for (let i = 0; i < h.length; i++) u[i] = h[i] << 16;
    } else throw new Error(`unsupported dtype ${t.dtype}`);
    w.set(name, out);
    params += out.length;
  }
  return { w, params };
}

export async function loadSukhoiNet(baseUrl: string): Promise<SukhoiNet> {
  const [cfgRes, binRes] = await Promise.all([fetch(`${baseUrl}.json`), fetch(`${baseUrl}.safetensors`)]);
  if (!cfgRes.ok || !binRes.ok) throw new Error("Viet weights not found");
  const manifest: PawnConfig = await cfgRes.json();
  const buf = await binRes.arrayBuffer();
  return { manifest, bytes: buf.byteLength, ...parseSafetensors(buf) };
}

// y[T][out] = x[T][in] · W[out][in]ᵀ + b
function linear(x: Float32Array, T: number, W: Float32Array, out: number, b?: Float32Array) {
  const inn = W.length / out;
  const y = new Float32Array(T * out);
  for (let t = 0; t < T; t++) {
    const xt = t * inn;
    for (let o = 0; o < out; o++) {
      const wo = o * inn;
      let s = b ? b[o] : 0;
      for (let i = 0; i < inn; i++) s += x[xt + i] * W[wo + i];
      y[t * out + o] = s;
    }
  }
  return y;
}

// RMSNorm (b undefined) or LayerNorm over rows of length w.length, eps 1e-5.
function norm(x: Float32Array, w: Float32Array, b?: Float32Array) {
  const D = w.length;
  const y = new Float32Array(x.length);
  for (let r = 0; r < x.length; r += D) {
    let mean = 0;
    if (b) {
      for (let i = 0; i < D; i++) mean += x[r + i];
      mean /= D;
    }
    let v = 0;
    for (let i = 0; i < D; i++) v += (x[r + i] - mean) ** 2;
    const s = 1 / Math.sqrt(v / D + 1e-5);
    for (let i = 0; i < D; i++) y[r + i] = (x[r + i] - mean) * s * w[i] + (b ? b[i] : 0);
  }
  return y;
}

// Exact GELU via erf (Abramowitz–Stegun 7.1.26, |err| < 1.5e-7).
function gelu(x: Float32Array) {
  for (let i = 0; i < x.length; i++) {
    const z = Math.abs(x[i]) / Math.SQRT2;
    const t = 1 / (1 + 0.3275911 * z);
    const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
    x[i] = 0.5 * x[i] * (1 + (x[i] < 0 ? -e : e));
  }
  return x;
}

const PIECES = "PNBRQK";

/** FEN → (piece id per square, castle bits, ep file+1), from the side to move's view (mirrors pawn/board.py). */
export function encodeFen(fen: string) {
  const [placement, stm, castling, ep] = fen.split(" ");
  const flip = stm === "b";
  const board = new Uint8Array(64);
  let rank = 7;
  let file = 0;
  for (const ch of placement) {
    if (ch === "/") {
      rank--;
      file = 0;
    } else if (ch >= "1" && ch <= "8") file += Number(ch);
    else {
      const mine = (ch === ch.toUpperCase()) !== flip;
      board[(rank * 8 + file) ^ (flip ? 56 : 0)] = PIECES.indexOf(ch.toUpperCase()) + (mine ? 1 : 7);
      file++;
    }
  }
  const [ok, oq, xk, xq] = flip ? "kqKQ" : "KQkq";
  const has = (c: string) => (castling.includes(c) ? 1 : 0);
  const castle = has(ok) | (has(oq) << 1) | (has(xk) << 2) | (has(xq) << 3);
  return { board, castle, ep: ep === "-" ? 0 : ep.charCodeAt(0) - 96 };
}

/** Raw 4096 logits indexed [from*64 + to] in the side-to-move's (mirrored) coordinates. */
export function forward(net: SukhoiNet, fen: string): Float32Array {
  const c = net.manifest;
  const W = (k: string) => net.w.get(k)!;
  const D = c.dim, H = c.heads, hd = D / H, hid = Math.round(c.mlp_mult * D), M = c.gab_templates;
  const { board, castle, ep } = encodeFen(fen);

  const x = new Float32Array(64 * D);
  const [piece, square, cas, epw] = [W("piece.weight"), W("square"), W("castle.weight"), W("ep.weight")];
  for (let t = 0; t < 64; t++)
    for (let d = 0; d < D; d++) x[t * D + d] = piece[board[t] * D + d] + square[t * D + d] + cas[castle * D + d] + epw[ep * D + d];

  const tW = W("templates.weight"), tb = W("templates.bias");
  const scores = new Float32Array(64);
  for (let l = 0; l < c.layers; l++) {
    const p = (k: string) => W(`blocks.${l}.${k}`);
    const y = norm(x, p("n1.weight"));
    const qkv = linear(y, 64, p("qkv.weight"), 3 * D); // per token: [q|k|v], each [head][hd]
    const q = new Float32Array(64 * D), k = new Float32Array(64 * D);
    for (let t = 0; t < 64; t++) {
      q.set(qkv.subarray(t * 3 * D, t * 3 * D + D), t * D);
      k.set(qkv.subarray(t * 3 * D + D, t * 3 * D + 2 * D), t * D);
    }
    const qn = norm(q, p("qn.weight")), kn = norm(k, p("kn.weight"));

    // GAB: a per-position attention bias, mixed from 16 learned 64×64 templates per head.
    const gs = D / c.gab_pool;
    const z = new Float32Array(64 * c.gab_pool);
    for (let i = 0; i < z.length; i++) {
      let s = 0;
      for (let j = 0; j < gs; j++) s += y[i * gs + j];
      z[i] = s / gs;
    }
    const z1 = norm(gelu(linear(z, 1, p("gab.compress.weight"), c.gab_hidden, p("gab.compress.bias"))), p("gab.norm1.weight"), p("gab.norm1.bias"));
    const z2 = norm(gelu(linear(z1, 1, p("gab.mix.weight"), H * M, p("gab.mix.bias"))), p("gab.norm2.weight"), p("gab.norm2.bias"));

    const a = new Float32Array(64 * D);
    for (let h = 0; h < H; h++) {
      const zh = z2.subarray(h * M, h * M + M);
      for (let i = 0; i < 64; i++) {
        let max = -Infinity;
        for (let j = 0; j < 64; j++) {
          let s = 0;
          for (let e = 0; e < hd; e++) s += qn[i * D + h * hd + e] * kn[j * D + h * hd + e];
          s /= Math.sqrt(hd);
          const r = (i * 64 + j) * M;
          s += tb[i * 64 + j];
          for (let m = 0; m < M; m++) s += zh[m] * tW[r + m];
          scores[j] = s;
          if (s > max) max = s;
        }
        let sum = 0;
        for (let j = 0; j < 64; j++) sum += scores[j] = Math.exp(scores[j] - max);
        for (let j = 0; j < 64; j++) {
          const pj = scores[j] / sum;
          const vj = j * 3 * D + 2 * D + h * hd;
          for (let e = 0; e < hd; e++) a[i * D + h * hd + e] += pj * qkv[vj + e];
        }
      }
    }
    const o = linear(a, 64, p("proj.weight"), D);
    for (let i = 0; i < x.length; i++) x[i] += o[i];

    // SwiGLU MLP
    const u = linear(norm(x, p("n2.weight")), 64, p("up.weight"), 2 * hid);
    const g = new Float32Array(64 * hid);
    for (let t = 0; t < 64; t++)
      for (let j = 0; j < hid; j++) {
        const gv = u[t * 2 * hid + j];
        g[t * hid + j] = (gv / (1 + Math.exp(-gv))) * u[t * 2 * hid + hid + j];
      }
    const dn = linear(g, 64, p("down.weight"), D);
    for (let i = 0; i < x.length; i++) x[i] += dn[i];
  }

  const xn = norm(x, W("norm.weight"));
  const P = c.policy_dim;
  const pq = linear(xn, 64, W("pq.weight"), P, W("pq.bias"));
  const pk = linear(xn, 64, W("pk.weight"), P, W("pk.bias"));
  const logits = new Float32Array(4096);
  for (let f = 0; f < 64; f++)
    for (let t = 0; t < 64; t++) {
      let s = 0;
      for (let e = 0; e < P; e++) s += pq[f * P + e] * pk[t * P + e];
      logits[f * 64 + t] = s / Math.sqrt(P);
    }
  return logits;
}

const squareIndex = (sq: string) => (sq.charCodeAt(1) - 49) * 8 + (sq.charCodeAt(0) - 97);

/**
 * Softmax over the legal moves only. `legal` are chess.js-style verbose moves; under-promotions
 * share a from/to slot with the queen promotion, so only queen promotions are kept.
 */
export function scoreMoves(
  net: SukhoiNet,
  fen: string,
  legal: { from: string; to: string; promotion?: string }[],
  temperature = 1,
): MoveScore[] {
  const logits = forward(net, fen);
  const flip = fen.split(" ")[1] === "w" ? 0 : 56;
  const moves = legal.filter((m) => !m.promotion || m.promotion === "q");
  const t = Math.max(temperature, 1e-3);
  const z = moves.map((m) => logits[(squareIndex(m.from) ^ flip) * 64 + (squareIndex(m.to) ^ flip)] / t);
  const max = Math.max(...z);
  const e = z.map((v) => Math.exp(v - max));
  const sum = e.reduce((a, v) => a + v, 0);
  return moves
    .map((m, i) => ({ from: m.from, to: m.to, promotion: m.promotion, prob: e[i] / sum }))
    .sort((a, b) => b.prob - a.prob);
}

/** temperature 0 → always the move Viet most likely plays; higher → more variety. */
export function sampleMove(scores: MoveScore[], temperature: number): MoveScore {
  if (temperature <= 0.05 || scores.length === 1) return scores[0];
  const w = scores.map((s) => s.prob ** (1 / temperature));
  let r = Math.random() * w.reduce((a, v) => a + v, 0);
  for (let i = 0; i < scores.length; i++) {
    r -= w[i];
    if (r <= 0) return scores[i];
  }
  return scores[scores.length - 1];
}
