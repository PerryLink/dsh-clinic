# dsh-clinic

**Verify a DeepSeek Harness plugin in one run—package structure, Cordis contracts, sandbox smoke, and ecosystem listing checks.**

[简体中文](README.md) · [English](README.en.md) · [Quick Start](#quick-start) · [Configuration](#configuration) · [FAQ](#faq)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-clinic?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-clinic) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-clinic/smoke.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-clinic/actions/workflows/smoke.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-clinic?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-clinic?ref=badge)

> Toolchain consolidation notice: this capability is consolidated into `dsh-dev` (prefer `npx dsh-dev clinic` for new workflows); this repository remains available for backward compatibility. Formerly `@perrylink/dsh-plugin-doctor`; do not confuse with the unrelated bare npm package `dsh-plugin-doctor`.

## Overview

`dsh-clinic` is a zero-dependency static checker and keyless sandbox smoke detector for DeepSeek Harness plugins. It partitions verification into four groups—`R` (package structure), `K` (Cordis v4 contracts), `D` (throwaway sandbox smoke), and `CC` (ecosystem directory checklists)—plus host-surface `X` checks, outputting six-state verdicts and deterministic exit codes `0`–`6`.

## Quick Start

1. Install as a DSH plugin or run directly as a CLI:

```sh
dsh plugin --profile web add dsh-clinic
```

2. Run offline static gates with zero installs or network calls:

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. Use directly in GitHub Actions via `action.yml` (`uses: PerryLink/dsh-clinic@main`) or the bundled `plugin-doctor.yml` workflow.

## Core Capabilities

- **R | Package structure (`R0`–`R8`)**: Validates manifest fields, `dsh.bundle.patch`, tarball contents, `cordis.patch.yml`, entry exports, dependency scopes, `engines`, and `files` allowlists.
- **K | Cordis contracts (`K1`–`K16`)**: Flags missing `inject` declarations, `ctx` serialization hazards, timers/listeners outside `ctx.effect`, removed v3 APIs, and nested activation specs (`K15`).
- **D | Keyless sandbox smoke (`D0`–`D3`, `D9`)**: Runs `npm pack`, `dsh plugin add`, `--dump-config`, and keyless headless boot inside a throwaway temp directory until `MISSING_CREDENTIAL` proves clean boot.
- **CC | Ecosystem checklists (`CC1`–`CC5`)**: Checks certification registry v1, catalog constraints, and `dshWorkshop` fields; includes `--format check` three-state output and anti-silent-pass exit codes (`2` for unknown groups, `6` for degraded all-skip runs).

## How It Works

![dsh-clinic five-track verification funnel and exit code flow](docs/assets/dsh-clinic-flow-v5-light.svg)

A single zero-dependency engine powers both the CLI (`doctor.mjs`) and the DSH host plugin (`plugin_doctor` / `/doctor`). Static groups `R` and `K` inspect `src/` (or fall back to `lib/`), `D` boots an isolated sandbox, and the worst status determines the verdict and exit code `0`–`6`.

## Commands, Tools & UI

| Entry | Kind | Description |
| :--- | :--- | :--- |
| `dsh-clinic` | CLI binary | Zero-dependency plugin verifier outputting human, JSON, or `--format check` reports with exit codes `0`–`6` |
| `plugin_doctor` | Model tool | Read-only host tool that surfaces degraded groups explicitly |
| `/doctor` | Slash command | Run plugin verification directly inside a DSH session |
| `action.yml` | GitHub Action | Drop-in CI gate supporting `only: R,K` |

## Configuration

See [docs/configuration.md](docs/configuration.md) for full details. `dsh-clinic` has no plugin-level Config schema; control behavior via CLI flags and tool arguments:

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--repo <path>` | Required | Target plugin repository or installed package path |
| `--only <groups>` | All | Comma-separated groups: `R`, `K`, `D`, `CC` (use ASCII aliases in CI) |
| `--no-smoke` | Off | Skip dynamic sandbox smoke; run static and checklist groups only |
| `--dsh <version>` | Peer floor | Target DSH version for sandbox smoke |
| `--json <path>` | None | Write JSON report to file (`-` writes to stdout) |
| `--format check` | `doctor` | Emit ecosystem three-state contract (`PASS` / `WARN` / `FAIL`) |
| `--workspace <root>` | Auto | Sibling family workspace directory for `CC1`–`CC5` and `K14` |
| `--allow-degraded` | Off | Explicitly accept all-skip groups (otherwise exits `6`) |
| `--no-nested-activation` | On | Disable `K15` nested activation spec check |

## Security Boundaries, Permissions & Known Limitations

- **Not a certification or security audit**: A passing run only certifies the evaluated checks did not fail; `dsh.standards` defaults to `not-run`.
- **Zero execution in static mode**: `R` and `K` never install or run target code; only `D` executes `npm pack` and keyless boot inside a throwaway temp directory.
- **Migrating from `@perrylink/dsh-plugin-doctor`**: Remove the legacy package before adding `dsh-clinic` so both do not register `id: plugin-doctor`.

## Compatibility

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **3,808** (2026-11-01 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-clinic); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Adopt self-service CI badges (Path A) by copying the bundled `plugin-doctor.yml` into `.github/workflows/` (see [FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- Full rule provenance and historical scan baselines live in [SPEC.md](SPEC.md) and [SURVEY.md](SURVEY.md).

## FAQ

- **Why does exit code 6 exist?** If every check in a requested group is skipped (e.g., no `src/` or `lib/` found), exit `6` prevents a false-green CI gate.
- **Can it run offline in CI?** Yes—pass `--only R,K --no-smoke`.
- **Is bare `dsh-plugin-doctor` on npm the same package?** No; that package belongs to a different author. Always use `dsh-clinic`.

## Ecosystem & Interoperability

`dsh-clinic` is part of the PerryLink DSH plugin family alongside `dsh-codemod`, `dsh-test-drive`, and `dsh-score`. See [docs/family.md](docs/family.md) for the full 99-plugin catalog.

## Development & License

```sh
npm test
npm run check:readmes
```

License: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-clinic) · [npm](https://www.npmjs.com/package/dsh-clinic)
<!-- /automd:footer -->
