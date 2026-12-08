"use client";
import { useEffect, useMemo, useState } from "react";
import { Chess } from "chess.js";
import { loadSukhoiNet, scoreMoves, type SukhoiNet } from "../chess/lib/sukhoiNet";

// Giuoco Pianissimo after 4...Nf6, white to move. The net scores it live in the browser.
const FEN = "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5";
const FILES = "abcdefgh";

type Status = "loading" | "ready" | "missing";

export default function HeroBoard() {
  const game = useMemo(() => new Chess(FEN), []);
  const [net, setNet] = useState<SukhoiNet | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [focus, setFocus] = useState(0);

  useEffect(() => {
    loadSukhoiNet("/chess-bot/pawn-sukhoi35")
      .then((n) => {
        setNet(n);
        setStatus("ready");
      })
      .catch(() => setStatus("missing"));
  }, []);

  const top = useMemo(() => {
    if (!net) return [];
    const legal = game.moves({ verbose: true });
    const san = new Map(legal.map((m) => [m.from + m.to, m.san]));
    return scoreMoves(net, FEN, legal)
      .slice(0, 3)
      .map((s) => ({ ...s, san: san.get(s.from + s.to) ?? "" }));
  }, [net, game]);

  const shown = top[focus];

  return (
    <figure className="w-full max-w-[26rem] mx-auto md:mx-0">
      <a href="/chess/" aria-label="Play a full game against my chess model" className="block rounded-xl">
        <div className="grid grid-cols-8 rounded-xl overflow-hidden select-none aspect-square shadow-[0_8px_24px_rgba(24,22,29,0.10)]">
          {game.board().map((row, r) =>
            row.map((piece, c) => {
              const sq = `${FILES[c]}${8 - r}`;
              const light = (r + c) % 2 === 0;
              const marked = shown && (shown.from === sq || shown.to === sq);
              return (
                <div key={sq} className={`relative aspect-square ${light ? "bg-board-light" : "bg-board-dark"}`}>
                  {marked && <span className="absolute inset-0 z-10 ring-[3px] ring-inset ring-uw-spirit-gold" />}
                  {c === 0 && (
                    <span className={`absolute left-1 top-0.5 font-mono text-[10px] ${light ? "text-board-dark" : "text-board-light"}`}>
                      {8 - r}
                    </span>
                  )}
                  {r === 7 && (
                    <span className={`absolute right-1 bottom-0 font-mono text-[10px] ${light ? "text-board-dark" : "text-board-light"}`}>
                      {FILES[c]}
                    </span>
                  )}
                  {piece && (
                    <img
                      src={`/chess/${piece.color === "w" ? "white" : "black"}${piece.type === "n" ? "kn" : piece.type}.svg`}
                      alt=""
                      className="absolute inset-[6%] w-[88%] h-[88%]"
                      draggable={false}
                    />
                  )}
                </div>
              );
            }),
          )}
        </div>
      </a>

      <figcaption className="mt-5">
        <p className="text-sm font-medium text-ink">What I&apos;d play here</p>
        {status === "missing" ? (
          <p className="mt-2 text-sm text-muted">The model didn&apos;t load. You can still play a full game.</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-1" aria-live="polite" aria-busy={status === "loading"}>
            {(top.length ? top : [null, null, null]).map((m, i) => (
              <li key={i}>
                <button
                  type="button"
                  disabled={!m}
                  onMouseEnter={() => setFocus(i)}
                  onFocus={() => setFocus(i)}
                  onClick={() => setFocus(i)}
                  className="w-full h-8 grid grid-cols-[3.5rem_1fr_3.5rem] items-center gap-3 rounded-md px-1 -mx-1 text-left hover:bg-raised transition-colors"
                  aria-label={m ? `${m.san}, ${(m.prob * 100).toFixed(1)} percent` : "Loading"}
                >
                  <span className="font-mono text-sm text-ink">{m?.san ?? "…"}</span>
                  <span className="h-1.5 rounded-full bg-raised overflow-hidden">
                    <span
                      className={`block h-full rounded-full transition-[width] duration-500 ease-out ${i === focus ? "bg-accent" : "bg-faint/50"}`}
                      style={{ width: m ? `${Math.max(m.prob * 100, 2)}%` : "0%" }}
                    />
                  </span>
                  <span className="font-mono text-sm text-muted text-right tabular-nums">
                    {m ? `${(m.prob * 100).toFixed(1)}%` : ""}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-sm text-faint">
          {net ? `${(net.params / 1e6).toFixed(2)}M-parameter` : "A small"} transformer fine-tuned on my own games, running in
          your browser.{" "}
          <a href="/chess/" className="text-accent underline-offset-4 hover:underline">
            Play a full game
          </a>
        </p>
      </figcaption>
    </figure>
  );
}
