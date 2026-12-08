// Asserts the TS forward pass reproduces the PyTorch/numpy logits for the shipped weights.
// Run: node chess-bot/check_ts_port.ts   (update EXPECT if the weights change)
import { readFileSync } from "node:fs";
const base = new URL("../public/chess-bot/pawn-sukhoi35", import.meta.url).pathname;
globalThis.fetch = (async (u: string) => {
  const d = readFileSync(base + (u.endsWith(".json") ? ".json" : ".safetensors"));
  return { ok: true, json: async () => JSON.parse(d.toString()), arrayBuffer: async () => d.buffer.slice(d.byteOffset, d.byteOffset + d.length) };
}) as typeof fetch;
const { loadSukhoiNet, forward } = await import("../src/app/chess/lib/sukhoiNet.ts");
const net = await loadSukhoiNet("x");
const L = forward(net, "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4");
const EXPECT: Record<number, number> = { 82: 13.362, 262: 13.2903, 723: 12.8377 }; // from the numpy reference
for (const [i, v] of Object.entries(EXPECT)) if (Math.abs(L[+i] - v) > 1e-3) throw new Error(`logit ${i}: ${L[+i]} != ${v}`);
console.log("TS port matches reference logits");
