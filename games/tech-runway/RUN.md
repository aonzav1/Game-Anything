# Runway 2026

Tech company business management simulation set from **Q1 2022 to Q4 2026**.

## Play in Browser
```sh
node harness/cli/ga.mjs serve games/tech-runway
```
Add `?lang=th` (default) or `?lang=en`, or `?seed=42`.

## Verify
```sh
node harness/cli/ga.mjs spec-check games/tech-runway --lint
node harness/cli/ga.mjs arena games/tech-runway --n 20 --policies informed,random
node harness/cli/ga.mjs verify games/tech-runway --trusted-package
```
