# dsh-clinic

**一次執行驗收一個 DSH 外掛——從套件結構、Cordis 契約到沙箱啟動與目錄清單。**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> 工具鏈收斂提示：本工具能力已併入統一開發 CLI `dsh-dev`（新專案建議使用 `npx dsh-dev clinic`）；本倉庫保留為歷史相容入口。原名 `@perrylink/dsh-plugin-doctor`，請勿與第三方裸名套件 `dsh-plugin-doctor` 混淆。

### 裝完後第一步試試

> 執行 `/doctor ./my-plugin` 或呼叫 `plugin_doctor` 對目前外掛倉庫執行 `R`（套件結構）與 `K`（Cordis v4 + 0.4.1 PTC 契約）靜態體檢。

## 簡介

`dsh-clinic` 是面向 DeepSeek Harness 外掛的零依賴靜態檢查與無金鑰沙箱冒煙檢測器，將核驗分為四層（`R` 套件結構、`K` Cordis v4 契約、`D` 一次性沙箱冒煙、`CC` 生態清單）及宿主契約 `X`，輸出六態結論與 `0`–`6` 確定性退出碼。

## 快速上手

1. 安裝為 DSH 外掛或直接以 CLI 執行：

```sh
dsh plugin --profile web add dsh-clinic
```

2. 離線執行靜態門禁（免裝依賴、免聯網）：

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. 在 GitHub Actions 中使用倉庫根目錄的 `action.yml` 或隨套件發布的 `plugin-doctor.yml`。

## 核心能力

- **R｜套件結構門禁（`R0`–`R9`）**：檢查基礎欄位、`dsh.bundle.patch`、tarball 完整性、`cordis.patch.yml`、匯出、Node `^24.22.3 || >=26.13.1` 基線（`R6`）、`files` 白名單與安裝衛生（`R9`）。
- **K｜Cordis 契約掃描（`K1`–`K17`）**：檢測未宣告 `inject`、`ctx` 序列化紅線、未包 `ctx.effect` 的監聽器/計時器、v3 遺留 API（`K7`）、waterfall `next()`（`K10`）、保留工具名遮蔽（`K11`）、巢狀 activation spec（`K15`）與熱重載釋放（`K17`）。
- **D｜無金鑰沙箱冒煙（`D0`–`D3`、`D9`）**：在臨時目錄執行 `npm pack`、`dsh plugin add`、`--dump-config` 與無金鑰 headless 啟動。
- **CC｜生態清單（`CC1`–`CC5`）與 X｜宿主契約（`X1`–`X5`）**：校驗目錄與宿主版本求交，支援 `--format check` 並防止靜默通過（未知分組退出碼 `2`，整組未真跑退出碼 `6`）。

## 工作原理

![dsh-clinic 五路取證漏斗與退出碼流程圖](docs/assets/dsh-clinic-flow-v5-light.svg)

`dsh-clinic` 以同一引擎同時服務 CLI（`doctor.mjs`）與 DSH 宿主（`plugin_doctor` 與 `/doctor`）：`R`/`K` 靜態唯讀，`D` 在臨時沙箱驗證安裝與啟動，最壞狀態決定 `0`–`6` 退出碼。

## 命令、工具與介面

| 入口 | 類型 | 說明 |
| :--- | :--- | :--- |
| `dsh-clinic` | CLI 命令 | 零依賴外掛檢測器，輸出報告、JSON 或三值契約與 `0`–`6` 退出碼 |
| `plugin_doctor` | 模型工具 | 宿主內唯讀檢測工具，降級時明確標註分組不冒充通過 |
| `/doctor` | 斜線命令 | 在對話中觸發外掛自檢並回傳完整報告 |
| `action.yml` | GitHub Action | 開箱即用的 CI 門禁動作 |

## 設定

完整參數說明見 [docs/configuration.md](docs/configuration.md)。透過 CLI 參數與工具入參控制：

| 參數 | 預設值 | 說明 |
| :--- | :--- | :--- |
| `--repo <path>` | 必填 | 被檢外掛倉路徑（原始碼樹或已裝套件目錄） |
| `--only <groups>` | 全部 | 指定分組：`R`、`K`、`D`、`CC` |
| `--no-smoke` | 關閉 | 跳過動態沙箱冒煙，僅跑靜態與清單 |
| `--dsh <version>` | peer 下限 | 冒煙使用的宿主版本 |
| `--json <path>` | 無 | 報告寫入檔案（`-` 寫 stdout） |
| `--format check` | `doctor` | 輸出三值契約檢視（`PASS` / `WARN` / `FAIL`） |
| `--workspace <root>` | 自動 | 家族工作區根目錄（供 `CC1`–`CC5` 與 `K14` 使用） |
| `--allow-degraded` | 關閉 | 顯式接受整組未真跑（否則回傳退出碼 `6`） |
| `--no-nested-activation` | 開啟 | 關閉 `K15` 巢狀 activation spec 檢查 |

## 安全邊界、權限與已知限制

- **非官方認證與安全稽核**：`pass` 僅代表檢查未失敗，不構成官方背書。
- **靜態檢查零執行第三方程式碼**：`R` 與 `K` 僅唯讀檔案；僅 `D` 組於臨時沙箱執行 `npm pack` 與無金鑰啟動。
- **舊套件遷移提醒**：請先移除 `@perrylink/dsh-plugin-doctor` 再安裝 `dsh-clinic`，避免 `id: plugin-doctor` 衝突。

## 相容性

DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · 零執行時期依賴

## 擴充與進階

- 可將 `plugin-doctor.yml` 複製至 `.github/workflows/` 啟用自助 CI 門禁（見 [FOR-ADOPTERS.md](FOR-ADOPTERS.md)）。
- 完整判據與基線見 [SPEC.md](SPEC.md) 與 [SURVEY.md](SURVEY.md)。

## FAQ

- **為何退出碼 6 很重要？** 整組 `skip` 時回傳 `6`，防止空跑被誤判為 CI 綠燈。
- **能否在 CI 離線執行？** 可以，使用 `--only R,K --no-smoke`。
- **裸名 `dsh-plugin-doctor` 是同一專案嗎？** 不是，請務必使用 `dsh-clinic`。

## 生態與互操作

`dsh-clinic` 屬於 PerryLink DSH 外掛家族，與 `dsh-codemod`、`dsh-test-drive`、`dsh-score` 組成開發驗收鏈路；完整目錄見 [docs/family.md](docs/family.md)。

## 開發與授權

```sh
pnpm run check
```

授權條款：[Apache-2.0](LICENSE)。
