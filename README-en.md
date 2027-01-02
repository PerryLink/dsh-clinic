# dsh-clinic

**Verify a DeepSeek Harness plugin in one run—from package structure and Cordis contracts to keyless sandbox boot and ecosystem listing checks.**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Toolchain notice: These capabilities are also bundled into the unified developer CLI `dsh-dev` (`npx dsh-dev clinic` recommended for new projects); this repository remains as a compatible entry point. Formerly `@perrylink/dsh-plugin-doctor`; the unscoped npm package `dsh-plugin-doctor` belongs to another author—do not confuse them.

### Try This First After Installing

> Run `/doctor ./my-plugin` or call `plugin_doctor` to run static `R` (package structure) and `K` (Cordis v4 + 0.4.1 PTC contract) checks on the current plugin repo.

## Overview

`dsh-clinic` is a zero-dependency static detector and keyless-sandbox smoke verifier for DeepSeek Harness plugins. It organizes verification into four readable groups (`R` package structure, `K` Cordis v4 contracts, `D` disposable sandbox smoke, `CC` ecosystem collection checks) plus host-contract checks `X`, emitting six-state verdicts (`pass` / `warn` / `info` / `skip` / `fail` / `error`) and seven deterministic exit codes (`0`–`6`).

## Quick Start

1. Install as a DSH plugin or run directly as a CLI:

```sh
dsh plugin --profile web add dsh-clinic
```

2. Run static gates offline (no dependencies, no network):

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. Use as a read-only gate in GitHub Actions via root `action.yml` or the bundled `plugin-doctor.yml`.

## Key Capabilities

- **R | Package Structure Gates (`R0`–`R9`)**: Checks core metadata, `dsh.bundle.patch` activation gate, tarball completeness, `cordis.patch.yml`, exports, dependency rules, Node `^24.22.3 || >=26.13.1` baseline (`R6`), `files` allowlist, legacy rc peer leftovers (`R8`), and zero-friction install hygiene (`R9`).
- **K | Cordis Contract Scans (`K1`–`K17`)**: Detects undeclared `inject`, `ctx` serialization violations, listeners/timers outside `ctx.effect`, v3 legacy APIs (`K7`), waterfall `next()` delegation (`K10`), reserved built-in/PTC tool shadowing (`K11`), nested activation specs (`K15`), and hot-reload disposal / `.role("secret")` / volatile imports (`K17`).
- **D | Keyless Sandbox Smoke (`D0`–`D3`, `D9`)**: Runs `npm pack`, `dsh plugin add`, `--dump-config`, and keyless headless boot in a throwaway directory.
- **CC | Ecosystem Listing (`CC1`–`CC5`) & X | Host Contracts (`X1`–`X5`)**: Validates registry, catalog, `dshWorkshop`, suite gates, and real host version intersections; supports `--format check` and prevents silent passes (unknown group exits `2`, whole unrun group exits `6`).

## How It Works

![dsh-clinic five-lane verification funnel and exit codes](docs/assets/dsh-clinic-flow-v5-light.svg)

`dsh-clinic` powers both the CLI (`doctor.mjs`) and the DSH host half (`plugin_doctor` tool and `/doctor` command) from one engine: `R`/`K` read source or `lib/` statically, `D` verifies install and boot in a disposable sandbox, and the worst status determines the final `0`–`6` exit code.

## Commands, Tools, and UI

| Entry | Type | Description |
| :--- | :--- | :--- |
| `dsh-clinic` | CLI command | Zero-dependency plugin detector outputting human-readable reports, JSON, or three-state contracts with exit codes `0`–`6` |
| `plugin_doctor` | Agent tool | In-host read-only detector that explicitly marks degraded groups instead of faking pass |
| `/doctor` | Slash command | Triggers plugin self-check inside chat and returns the full report |
| `action.yml` | GitHub Action | Ready-to-use CI gate action (supports `only: R,K`) |

## Configuration

Full parameter details are in [docs/configuration.md](docs/configuration.md). `dsh-clinic` has no plugin-level Config schema and is controlled via CLI flags and tool parameters:

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--repo <path>` | Required | Target plugin repository path (source tree or installed package directory) |
| `--only <groups>` | All | Select groups: `R`, `K`, `D`, `CC` |
| `--no-smoke` | Off | Skip dynamic sandbox smoke and run static/listing checks only |
| `--dsh <version>` | Peer floor | Host DSH version used for smoke testing |
| `--json <path>` | None | Write JSON report to file (`-` for stdout) |
| `--format check` | `doctor` | Emit three-state contract view (`PASS` / `WARN` / `FAIL`) |
| `--workspace <root>` | Auto | Family workspace root (used by `CC1`–`CC5` and `K14`) |
| `--allow-degraded` | Off | Explicitly accept an entire unrun group (otherwise exits `6`) |
| `--no-nested-activation` | On | Disable `K15` nested activation spec check |

## Security Boundaries, Permissions, and Known Limitations

- **Not Official Certification or Security Audit**: `pass` means checks did not fail; it is not official endorsement. `dsh.standards` defaults to `not-run`.
- **Zero Third-Party Execution in Static Mode**: `R` and `K` only read files statically; only group `D` executes `npm pack` and keyless boot inside a temporary sandbox.
- **Migration Note**: Uninstall `@perrylink/dsh-plugin-doctor` before installing `dsh-clinic` to avoid `id: plugin-doctor` conflicts.

## Compatibility

DSH `>=0.4.0-rc.1 <0.5.0-0` (aligned with `0.4.1-alpha.1` `R0–R9` / `K1–K17` rules) · Node `^24.22.3 || >=26.13.1` · Zero runtime dependencies

## Extensions and Advanced Usage

- Adopt self-service CI badges (Path A) by copying `plugin-doctor.yml` into `.github/workflows/` (see [FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- Full rule provenance and historical baselines are documented in [SPEC.md](SPEC.md) and [SURVEY.md](SURVEY.md).

## FAQ

- **Why does exit code 6 matter?** When an entire requested group is `skip` (for example, neither `src/` nor `lib/` exists), exit code `6` prevents an empty run from looking green in CI.
- **Can it run offline in CI?** Yes—use `--only R,K --no-smoke` for fully offline static checks.
- **Is unscoped `dsh-plugin-doctor` the same package?** No; always use `dsh-clinic`.

## Ecosystem and Interoperability

`dsh-clinic` belongs to the PerryLink DSH plugin family and forms a complete verification pipeline with `dsh-codemod`, `dsh-test-drive`, and `dsh-score`. See [docs/family.md](docs/family.md).

## Development and License

```sh
pnpm run check
```

License: [Apache-2.0](LICENSE).
