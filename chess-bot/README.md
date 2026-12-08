# Chess bot

The `/chess/` page and the home hero board run **Pawn** ([d3xvn/pawn](https://github.com/d3xvn/pawn), MIT),
a 0.94M-parameter searchless chess transformer, fine-tuned to play like **Sukhoi35**. Inference is
a hand-written TypeScript forward pass (`src/app/chess/lib/sukhoiNet.ts`) that reads
`public/chess-bot/pawn-sukhoi35.{json,safetensors}` directly.

On Sukhoi35's 500 most recent games (17,940 positions, held out from fine-tuning), top-1 move match:
original Pawn 47.8%, fine-tuned 55.6%, the previous from-scratch CNN 52.3%.

## Fine-tune
Open `Pawn_finetune_Sukhoi35.ipynb` in Colab (T4 GPU), run all, and copy the downloaded
`pawn-sukhoi35.{json,safetensors}` into `public/chess-bot/`. Re-add `"valTop1"` to the JSON
(the site shows it). Then check the TS port still matches:

```bash
node chess-bot/check_ts_port.ts
```

