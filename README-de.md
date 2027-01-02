# dsh-clinic

**Prüfe ein DeepSeek-Harness-Plugin in einem Lauf – von Paketstruktur und Cordis-Verträgen bis zu schlüssellosem Sandbox-Start und Ökosystem-Checks.**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Toolchain-Hinweis: Diese Prüfungen sind auch im einheitlichen CLI `dsh-dev` (`npx dsh-dev clinic`) enthalten; dieses Repository bleibt als kompatibler Einstieg bestehen. Nicht mit dem fremden npm-Paket `dsh-plugin-doctor` verwechseln.

### Erster Test nach der Installation

> Führe `/doctor ./my-plugin` aus oder rufe `plugin_doctor` auf, um die statischen Prüfungen `R` (Paketstruktur) und `K` (Cordis v4 + 0.4.1 PTC-Vertrag) auszuführen.

## Überblick

`dsh-clinic` ist ein abhängigkeitsfreier statischer Prüfer und schlüsselloser Sandbox-Smoke-Tester für DeepSeek-Harness-Plugins. Er gliedert Checks in vier Gruppen (`R`, `K`, `D`, `CC`) plus Host-Verträge `X` und liefert sechs Zustände sowie deterministische Exit-Codes `0`–`6`.

## Schnellstart

1. Als DSH-Plugin installieren oder per CLI starten:

```sh
dsh plugin --profile web add dsh-clinic
```

2. Statische Gates offline ausführen:

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. In GitHub Actions über `action.yml` oder `plugin-doctor.yml` einbinden.

## Kernfunktionen

- **R | Paketstruktur-Gates (`R0`–`R9`)**: Prüft Metadaten, `dsh.bundle.patch`, Tarball, `cordis.patch.yml`, Exports, Node `^24.22.3 || >=26.13.1` (`R6`), `files` und Installationshygiene (`R9`).
- **K | Cordis-Vertragsscans (`K1`–`K17`)**: Erkennt fehlendes `inject`, `ctx`-Serialisierung, Listener außerhalb von `ctx.effect`, v3-APIs (`K7`), Waterfall `next()` (`K10`), reservierte Tool-Namen (`K11`), verschachtelte activation specs (`K15`) und Hot-Reload-Freigabe (`K17`).
- **D | Schlüsselloser Sandbox-Smoke (`D0`–`D3`, `D9`)**: Testet `npm pack`, `dsh plugin add`, `--dump-config` und Headless-Boot in einem Wegwerfverzeichnis.
- **CC | Ökosystem (`CC1`–`CC5`) & X | Host-Verträge (`X1`–`X5`)**: Unterstützt `--format check` und verhindert stilles Grün (unbekannte Gruppe liefert `2`, komplett übersprungene Gruppe liefert `6`).

## Funktionsweise

![Fünfspuriger Prüftrichter und Exit-Codes von dsh-clinic](docs/assets/dsh-clinic-flow-v5-light.svg)

Eine gemeinsame Engine treibt CLI (`doctor.mjs`) und Host (`plugin_doctor` / `/doctor`) an; der schwerste Status bestimmt den Exit-Code `0`–`6`.

## Befehle, Tools und Oberfläche

| Einstieg | Typ | Beschreibung |
| :--- | :--- | :--- |
| `dsh-clinic` | CLI-Befehl | Gibt Bericht, JSON oder Drei-Zustands-Vertrag mit Exit-Codes `0`–`6` aus |
| `plugin_doctor` | Agent-Tool | Schreibgeschützter Host-Prüfer mit expliziter Kennzeichnung degradierter Gruppen |
| `/doctor` | Slash-Befehl | Startet die Selbstprüfung im Chat und liefert den Vollbericht |
| `action.yml` | GitHub Action | Sofort einsatzbereites CI-Gate |

## Konfiguration

Details siehe [docs/configuration.md](docs/configuration.md). Steuerung über CLI-Flags und Tool-Parameter:

| Parameter | Standard | Beschreibung |
| :--- | :--- | :--- |
| `--repo <path>` | Erforderlich | Pfad zum zu prüfenden Plugin-Repository |
| `--only <groups>` | Alle | Gruppen wählen: `R`, `K`, `D`, `CC` |
| `--no-smoke` | Aus | Überspringt Sandbox-Smoke und führt nur statische Checks aus |
| `--dsh <version>` | Peer-Untergrenze | Host-Version für den Smoke-Test |
| `--json <path>` | Keine | Schreibt JSON-Bericht in Datei (`-` für stdout) |
| `--format check` | `doctor` | Drei-Zustands-Ansicht (`PASS` / `WARN` / `FAIL`) |
| `--workspace <root>` | Auto | Familien-Workspace-Wurzel (`CC1`–`CC5` und `K14`) |
| `--allow-degraded` | Aus | Akzeptiert komplett übersprungene Gruppe explizit (sonst Exit-Code `6`) |
| `--no-nested-activation` | Ein | Deaktiviert `K15`-Prüfung auf verschachtelte activation specs |

## Sicherheitsgrenzen, Berechtigungen und bekannte Einschränkungen

- **Keine offizielle Zertifizierung**: `pass` bedeutet lediglich, dass kein Check fehlgeschlagen ist.
- **Keine Fremdcode-Ausführung im statischen Modus**: `R` und `K` lesen nur Dateien.
- **Migrationshinweis**: Entferne `@perrylink/dsh-plugin-doctor` vor der Installation von `dsh-clinic` (`id: plugin-doctor`-Konflikt).

## Kompatibilität

DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Keine Laufzeitabhängigkeiten

## Erweiterungen und Fortgeschrittenes

- Kopiere `plugin-doctor.yml` nach `.github/workflows/` für eigene CI-Badges (siehe [FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- Regelherkunft und Baselines stehen in [SPEC.md](SPEC.md) und [SURVEY.md](SURVEY.md).

## FAQ

- **Warum ist Exit-Code 6 wichtig?** Er verhindert, dass ein leerer Lauf in CI fälschlich grün erscheint.
- **Läuft es offline in CI?** Ja, mit `--only R,K --no-smoke`.
- **Ist `dsh-plugin-doctor` dasselbe Paket?** Nein; nutze immer `dsh-clinic`.

## Ökosystem und Interoperabilität

`dsh-clinic` gehört zur PerryLink-DSH-Plugin-Familie neben `dsh-codemod`, `dsh-test-drive` und `dsh-score`. Vollständiger Katalog in [docs/family.md](docs/family.md).

## Entwicklung und Lizenz

```sh
pnpm run check
```

Lizenz: [Apache-2.0](LICENSE).
