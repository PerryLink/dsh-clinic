# dsh-clinic Screenshot Storyboard

## Existing Visual Assets (Preserved)

1. `docs/assets/dsh-clinic-flow-v5-light.svg` (and dark/legacy variants) — Five-lane verification funnel (`R`/`K`/`D`/`CC`/`X`) and exit-code flow diagram.
2. `docs/assets/dsh-clinic-demo.gif`, `docs/assets/dsh-clinic-hero-*.webp`, `docs/assets/dsh-plugin-doctor-*.png` — Demo, evidence, and hero visuals.

## Planned Supplementary Captures (Optional Future Refresh)

| Shot | Scene | Key Callouts | Target File |
|---|---|---|---|
| Shot 1 | `/doctor ./my-plugin` in DSH Web UI running `R` + `K` static checks | Six-state verdicts and `K1`–`K17` / `R0`–`R9` summary | `docs/assets/dsh-clinic-doctor-cmd-real.png` |
| Shot 2 | `npx dsh-clinic --repo . --no-smoke --only R,K --format check` terminal output | Three-state `PASS`/`WARN`/`FAIL` contract view and exit code | `docs/assets/dsh-clinic-cli-check-real.png` |
| Shot 3 | Degraded group detection (`exit 6`) vs `--allow-degraded` | Explicit degraded-group visibility preventing silent CI pass | `docs/assets/dsh-clinic-degraded-real.png` |

## Capture Guidelines

- Resolution: `1440x900` light theme, sanitized local paths, no tokens.
- Keep all existing files in `docs/assets/` untouched.
