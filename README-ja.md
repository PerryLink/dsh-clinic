# dsh-clinic

**1 回の実行で DSH プラグインを総合検証——パッケージ構造・Cordis 契約・サンドボックス起動・エコシステム掲載チェックまで。**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> ツールチェーン統合のお知らせ：本機能は統合 CLI `dsh-dev`（新規プロジェクトは `npx dsh-dev clinic` 推奨）に統合されています。本リポジトリは互換エントリとして維持されます。無関係な npm パッケージ `dsh-plugin-doctor` と混同しないでください。

### インストール後の最初の操作

> `/doctor ./my-plugin` を実行するか `plugin_doctor` を呼び出し、`R`（パッケージ構造）と `K`（Cordis v4 + 0.4.1 PTC 契約）の静的チェックを実行してください。

## 概要

`dsh-clinic` は DeepSeek Harness プラグイン向けのゼロ依存静的チェッカー兼キーレス・サンドボックス・スモーク検証器です。`R`（パッケージ構造）、`K`（Cordis v4 契約）、`D`（使い捨てサンドボックス起動）、`CC`（エコシステム一覧）およびホスト契約 `X` を検証し、6 状態の判定と決定的な終了コード `0`–`6` を返します。

## クイックスタート

1. DSH プラグインとしてインストールまたは CLI 実行：

```sh
dsh plugin --profile web add dsh-clinic
```

2. オフラインで静的ゲートを実行（依存導入・通信不要）：

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. GitHub Actions ではルートの `action.yml` または同梱の `plugin-doctor.yml` を利用できます。

## 主な機能

- **R｜パッケージ構造ゲート（`R0`–`R9`）**：基本メタデータ、`dsh.bundle.patch`、tarball、`cordis.patch.yml`、exports、Node `^24.22.3 || >=26.13.1`（`R6`）、`files`、インストール衛生（`R9`）を検査。
- **K｜Cordis 契約スキャン（`K1`–`K17`）**：未宣言 `inject`、`ctx` シリアライズ違反、`ctx.effect` 外のリスナー、v3 旧 API（`K7`）、waterfall `next()`（`K10`）、予約ツール名衝突（`K11`）、ネスト activation spec（`K15`）、ホットリロード解放（`K17`）を検出。
- **D｜キーレス・サンドボックス・スモーク（`D0`–`D3`, `D9`）**：一時ディレクトリで `npm pack`、`dsh plugin add`、`--dump-config`、キーレス起動を検証。
- **CC｜エコシステム一覧（`CC1`–`CC5`）と X｜ホスト契約（`X1`–`X5`）**：`--format check` を提供し、サイレント通過を防止（不明グループは終了コード `2`、全スキップは終了コード `6`）。

## 仕組み

![dsh-clinic 5 レーン検証ファネルと終了コード](docs/assets/dsh-clinic-flow-v5-light.svg)

単一エンジンで CLI（`doctor.mjs`）と DSH ホスト側（`plugin_doctor` / `/doctor`）を駆動し、最悪ステータスで `0`–`6` の終了コードを決定します。

## コマンド・ツール・UI

| エントリ | 種別 | 説明 |
| :--- | :--- | :--- |
| `dsh-clinic` | CLI コマンド | レポート、JSON、または 3 値契約と終了コード `0`–`6` を出力 |
| `plugin_doctor` | エージェントツール | ホスト内読み取り専用チェッカー（縮退グループを明示） |
| `/doctor` | スラッシュコマンド | チャット内でセルフチェックを実行してレポート返却 |
| `action.yml` | GitHub Action | そのまま使える CI ゲートアクション |

## 構成

詳細は [docs/configuration.md](docs/configuration.md) を参照してください。CLI フラグとツール引数で制御します：

| パラメーター | デフォルト | 説明 |
| :--- | :--- | :--- |
| `--repo <path>` | 必須 | 検査対象プラグインリポジトリのパス |
| `--only <groups>` | すべて | グループ指定：`R`、`K`、`D`、`CC` |
| `--no-smoke` | オフ | 動的サンドボックス起動を省略し静的検査のみ実行 |
| `--dsh <version>` | peer 下限 | スモークテストに使うホストバージョン |
| `--json <path>` | なし | JSON レポート出力先（`-` で stdout） |
| `--format check` | `doctor` | 3 値契約ビュー（`PASS` / `WARN` / `FAIL`）を出力 |
| `--workspace <root>` | 自動 | ファミリーワークスペースルート（`CC1`–`CC5`・`K14` 用） |
| `--allow-degraded` | オフ | グループ全体の未実行を明示許可（未指定時は終了コード `6`） |
| `--no-nested-activation` | オン | `K15` ネスト activation spec 検査を無効化 |

## セキュリティ境界・権限・既知の制限

- **公式認証やセキュリティ監査ではありません**：`pass` は失敗未検出を意味するのみです。
- **静的モードではサードパーティコードを実行しません**：`R`・`K` は読み取り専用です。
- **移行注意**：`@perrylink/dsh-plugin-doctor` と同時インストールしないでください（`id: plugin-doctor` 衝突）。

## 互換性

DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · ランタイム依存ゼロ

## 拡張と応用

- `plugin-doctor.yml` を `.github/workflows/` にコピーしてセルフサービス CI バッジを構築できます（[FOR-ADOPTERS.md](FOR-ADOPTERS.md)）。
- 規則の根拠とベースラインは [SPEC.md](SPEC.md) と [SURVEY.md](SURVEY.md) を参照してください。

## FAQ

- **終了コード 6 が重要な理由は？** グループ全体が `skip` になった空実行が CI で緑になるのを防ぐためです。
- **CI でオフライン実行できますか？** はい、`--only R,K --no-smoke` で完全オフライン実行できます。
- **裸名 `dsh-plugin-doctor` と同じですか？** いいえ、別作者のパッケージです。常に `dsh-clinic` を使用してください。

## エコシステムと相互運用

`dsh-clinic` は PerryLink DSH プラグインファミリーの一員で、`dsh-codemod`、`dsh-test-drive`、`dsh-score` と連携します。一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
pnpm run check
```

ライセンス：[Apache-2.0](LICENSE)。
