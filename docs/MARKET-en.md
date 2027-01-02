# dsh-clinic — Zero-Dependency Static & Keyless-Sandbox Plugin Detector

> Verify a DeepSeek Harness plugin in one run—from package structure and Cordis contracts to keyless sandbox boot and ecosystem listing checks.

## Quick Install

```sh
dsh plugin --profile web add dsh-clinic
```

> Toolchain Notice: These checks are also bundled into the unified developer CLI `dsh-dev` (`npx dsh-dev clinic` recommended for new projects); this repository remains as a compatible entry point. Do not confuse with the unrelated npm package `dsh-plugin-doctor`.

## Who It Is For

- Plugin authors running pre-release checks across package structure (`R0`–`R9`), Cordis v4 / 0.4.1 PTC contracts (`K1`–`K17`), keyless sandbox smoke (`D0`–`D3`, `D9`), and ecosystem listing checks (`CC1`–`CC5`).
- Teams enforcing zero-dependency offline CI gates via `action.yml` / `plugin-doctor.yml` with deterministic `0`–`6` exit codes.

## Highlights

- **Four Layered Groups + Host Contract `X`**: Covers `R` package gates, `K` Cordis scans, `D` disposable sandbox smoke, and `CC` ecosystem checks with six-state verdicts and exit codes `0`–`6`.
- **No Silent Green CI**: Unknown groups exit `2`; an entire unrun group exits `6` unless `--allow-degraded` is explicitly passed.
- **Zero Third-Party Code Execution in Static Mode**: `R` and `K` only read repository files; only group `D` runs `npm pack` and keyless headless boot in a throwaway sandbox.
- **Single Engine Across CLI, Host & CI**: Ships `dsh-clinic` CLI, `plugin_doctor` tool, `/doctor` slash command, and `action.yml`.

## Getting Started

1. Install: `dsh plugin --profile web add dsh-clinic`.
2. Run offline static checks: `npx dsh-clinic --repo . --no-smoke --only R,K`.
3. In chat, run `/doctor ./my-plugin` or invoke `plugin_doctor`.

## Architecture Flow

- ![dsh-clinic five-lane verification funnel and exit codes](assets/dsh-clinic-flow-v5-light.svg)

## Compatibility & License

- DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Zero runtime dependencies · License `Apache-2.0`
- Full documentation is available in `README-en.md`, `docs/configuration.md`, and `SPEC.md`.
