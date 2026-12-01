# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site (Next.js 15 App Router, React 19, Tailwind v4, framer-motion) plus a small chess-playing neural net ("SukhoiBot") trained in Python and run in the browser.

## Commands

```bash
npm run dev      # dev server
npm run build    # static export → out/
npm run lint     # next lint
npx tsc --noEmit # type check (the build does NOT type check, see below)
```

There is no test suite.

Chess bot (Python, needs `torch numpy chess`):

```bash
python3 chess-bot/build_notebook.py                                      # regenerate the Colab notebook after editing sukhoi_bot.py
DATA_DIR=data OUT_DIR=chess-bot/out python chess-bot/sukhoi_bot.py       # train locally
```

## Build / deploy constraints

- `next.config.ts` sets `output: 'export'` with `distDir: 'out'`, `trailingSlash: true`, unoptimized images. The site is fully static (GitHub Pages): no API routes, server actions, middleware, or `next/image` optimization.
- `eslint.ignoreDuringBuilds` and `typescript.ignoreBuildErrors` are on, so a green build proves nothing about types or lint. Run `npx tsc --noEmit` and `npm run lint` yourself.
- Internal links use trailing slashes (`/chess/`, `/projects/`).

## Architecture

- **Home page is client-only.** `src/app/page.tsx` loads every section via `next/dynamic` with `ssr: false` and renders nothing until mounted. A `LoadingScreen` boot animation plays first, except when the URL has a hash (e.g. `/#projects` from another page), which skips it and scrolls to the section. `ClientLayout` (wrapped by `layout.tsx`) mounts the global `Navbar`, `AppleCursor`, and `ScrollIndicator` the same way.
- **Theming.** `src/app/globals.css` defines semantic tokens (`page`, `surface`, `raised`, `ink`, `muted`, `faint`, `line`, `accent`, `on-accent`) that flip under a `.dark` class on `<html>`, plus UW palette and `board-light`/`board-dark` colors for the chessboard. Use the semantic Tailwind classes (`bg-page`, `text-ink`, …) rather than raw colors so dark mode works. UW purple is the only accent; type is Schibsted Grotesk, with JetBrains Mono only for chess notation and figures. Home sections share the `Section` wrapper and a `9.5rem` left meta column. An inline script in `layout.tsx` applies the saved theme before first paint; `DarkModeToggle` toggles the class and `localStorage.theme`.
- **Project data.** `src/app/projects/data.ts` is the single source for projects, used by both the home `ProjectsSection` and the `/projects/` library (`ProjectsLibrary`, `ProjectCard`, `ProjectModal`). `info/portfolio_summary.md` is a prose copy of the same bio/experience/projects content; keep it in sync when content changes.
- **Chess.** The home hero's `HeroBoard` loads the same model and shows its top 3 moves for a fixed position, linking to `/chess/`. The playable game is `src/app/chess/ChessArena.tsx` (chess.js for rules). Moves come from `src/app/chess/lib/sukhoiNet.ts`, a hand-written pure-TypeScript conv-net forward pass (no ML runtime) that loads fp16 weights from `public/chess-bot/sukhoi-bot.{json,bin}`.

## SukhoiBot (chess-bot/)

- `chess-bot/sukhoi_bot.py` is the source of truth, written as `# %%` cells. `SukhoiBot_Colab.ipynb` is generated from it by `build_notebook.py`. Never edit the notebook directly.
- Training normally runs on Colab (T4 GPU) with PGNs pulled from Google Drive. Locally the PGNs live in `data/` (gitignored, ~290MB). The final cell exports `sukhoi-bot.json` (manifest: shape, tensor offsets) and `sukhoi-bot.bin` (fp16, BatchNorm folded into conv), which get copied into `public/chess-bot/`.
- **Python/TS parity:** `encodeFen` and the move indexing in `sukhoiNet.ts` must mirror `encode()` and `move_index()` in `sukhoi_bot.py` (side-to-move perspective, board flipped with `^ 56` for black, square index = rank*8+file, move index = from*64+to). Change one, change the other. The same applies to the layer layout read from the manifest.
- Training data rules: games with Sukhoi35 teach Sukhoi35's moves; otherwise the winner's moves, and on a draw the lower-rated side's (both if equal).
