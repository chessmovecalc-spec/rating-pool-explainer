# Rating-pool explainer

An interactive expected-score widget (Elo, with optional Glicko rating deviation) and a how-to page explaining why a 1500 rating on one chess site is not the same as 1500 on another.

Live: https://chessmovecalc-spec.github.io/rating-pool-explainer/

## What it computes

- Elo expected score: `E = 1 / (1 + 10^((Rb - Ra) / 400))`
- Glicko-adjusted expected score: the gap is multiplied by `g(RD) = 1 / sqrt(1 + 3 q^2 RD^2 / pi^2)`, `q = ln(10)/400`
- Expected points over N games, and a gap table

It does not convert ratings between sites; no such official formula exists.

## Example output

| Input | Output |
| --- | --- |
| 1500 vs 1400 | 0.640 |
| 1500 vs 1400, opponent RD 350 | 0.595 (g = 0.669) |
| 1800 vs 1500, opponent RD 200 | 0.811 |

## Run locally

Open `index.html`. No build, no dependencies, no trackers.

## License

MIT
