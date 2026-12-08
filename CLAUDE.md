# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site (Next.js 15 App Router, React 19, Tailwind v4, framer-motion) plus a small chess transformer (Pawn, fine-tuned on the owner's games) run in the browser.

## Commands

```bash
npm run dev      # dev server
npm run build    # static export → out/
npm run lint     # next lint
npx tsc --noEmit # type check (the build does NOT type check, see below)
```

There is no test suite.

Chess bot: `node chess-bot/check_ts_port.ts` checks the TS forward pass against reference logits.

## Build / deploy constraints

- `next.config.ts` sets `output: 'export'` with `distDir: 'out'`, `trailingSlash: true`, unoptimized images. The site is fully static (GitHub Pages): no API routes, server actions, middleware, or `next/image` optimization.
- `eslint.ignoreDuringBuilds` and `typescript.ignoreBuildErrors` are on, so a green build proves nothing about types or lint. Run `npx tsc --noEmit` and `npm run lint` yourself.
- Internal links use trailing slashes (`/chess/`, `/projects/`).

## Architecture

- **Home page is client-only.** `src/app/page.tsx` loads every section via `next/dynamic` with `ssr: false` and renders nothing until mounted. A `LoadingScreen` boot animation plays first, except when the URL has a hash (e.g. `/#projects` from another page), which skips it and scrolls to the section. `ClientLayout` (wrapped by `layout.tsx`) mounts the global `Navbar`, `AppleCursor`, and `ScrollIndicator` the same way.
- **Theming.** `src/app/globals.css` defines semantic tokens (`page`, `surface`, `raised`, `ink`, `muted`, `faint`, `line`, `accent`, `on-accent`) that flip under a `.dark` class on `<html>`, plus UW palette and `board-light`/`board-dark` colors for the chessboard. Use the semantic Tailwind classes (`bg-page`, `text-ink`, …) rather than raw colors so dark mode works. UW purple is the only accent; type is Schibsted Grotesk, with JetBrains Mono only for chess notation and figures. Home sections share the `Section` wrapper and a `9.5rem` left meta column. An inline script in `layout.tsx` applies the saved theme before first paint; `DarkModeToggle` toggles the class and `localStorage.theme`.
- **Project data.** `src/app/projects/data.ts` is the single source for projects, used by both the home `ProjectsSection` and the `/projects/` library (`ProjectsLibrary`, `ProjectCard`, `ProjectModal`). `info/portfolio_summary.md` is a prose copy of the same bio/experience/projects content; keep it in sync when content changes.
- **Chess.** The home hero's `HeroBoard` loads the same model and shows its top 3 moves for a fixed position, linking to `/chess/`. The playable game is `src/app/chess/ChessArena.tsx` (chess.js for rules). Moves come from `src/app/chess/lib/sukhoiNet.ts`, a hand-written pure-TypeScript transformer forward pass (no ML runtime) that reads `public/chess-bot/pawn-sukhoi35.{json,safetensors}` directly.

## Chess bot (chess-bot/)

- The served model is Pawn (github.com/d3xvn/pawn, MIT, 0.94M params) fine-tuned on Sukhoi35's games by `chess-bot/Pawn_finetune_Sukhoi35.ipynb` (Colab). Copy its `pawn-sukhoi35.{json,safetensors}` into `public/chess-bot/`; the public JSON carries an extra `valTop1` the UI displays.
- **Python/TS parity:** `encodeFen` and `forward` in `sukhoiNet.ts` mirror `encode_fen` (pawn/board.py) and the PyTorch `Pawn` class in the notebook: side-to-move perspective, board flipped with `^ 56` for black, square = rank*8+file, move index = from*64+to, promotions share the queen's slot. Change one, change the other, then run `node chess-bot/check_ts_port.ts`.
