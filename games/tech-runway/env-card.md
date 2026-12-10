# Runway 2026 — Agent Environment Card

## Overview
- **ID**: `tech-runway`
- **Horizon**: 20 quarters (`Q1 2022` – `Q4 2026`), 2 turns per quarter (`ops` stage, then `mgmt` stage).
- **Goal**: Finish `Q4 2026` with `cash > 0`, `reputation >= 40`, `productLevel >= targetProduct`, `aiReadiness >= targetAi`, and `qrr >= targetQrrRatio * burn` (`readiness === 100`).

## Launch Commands
- Browser preview: `node harness/cli/ga.mjs serve games/tech-runway`
- Headless arena: `node harness/cli/ga.mjs arena games/tech-runway --n 20 --policies informed,random`
- Headless verification: `node harness/cli/ga.mjs verify games/tech-runway --only env,i18n,style,controls,ux,feel,world,notext,dominance,coverage,mastery --trusted-package`

## Observation Space
Public fields returned by `env.observe(S)`:
- `quarter` (`1..20`), `quarters` (`20`), `year` (`2022..2026`), `qOfYear` (`1..4`), `stage` (`"ops" | "mgmt"`)
- `cash`, `burn`, `runway`, `qrr`, `arNext`, `debt`, `team`
- `productLevel` (`0..4`), `productProgress` (`0..2`), `aiReadiness` (`0..100`), `reputation` (`0..100`), `techDebt` (`0..100`), `readiness` (`0..100`)
- `grantLeft` (`0..2`), `grantAmount`, `grantCooldown` (`0..2`)
- `news` (current quarter macro event ID), `aiDisruption`, `targetProduct`, `targetAi`, `targetQrrRatio`

## Action Space
- **Stage `ops`**: `take-project`, `build-product`, `apply-grant`, `adopt-ai`, `focus-sales`, `hold-ops` (idle)
- **Stage `mgmt`**: `hire-team`, `trim-costs`, `bridge-credit`, `repay-debt`, `keep-steady` (idle)

## Baselines & Splits
- **Train seeds**: `100000..199999`
- **Held-out seeds**: `400000..499999`
- **Showcase seeds**: `700000..709999`
- **Policies**: `agents/informed.mjs` vs built-in `random` and `idle`.
