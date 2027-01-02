# dsh-clinic

**一次运行验收一个 DSH 插件——从包结构、cordis 契约到沙箱启动与目录清单。**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-clinic?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-clinic) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-clinic/smoke.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-clinic/actions/workflows/smoke.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-clinic?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-clinic?ref=badge)

> 工具链收敛提示：本工具能力已并入统一开发 CLI `dsh-dev`（新项目推荐直接使用 `npx dsh-dev clinic`）；本仓库保留为历史兼容入口。原名 `@perrylink/dsh-plugin-doctor`；npm 裸名 `dsh-plugin-doctor` 属于其他作者，请勿混淆。


### 装完后第一句试试

> 运行 `/doctor ./my-plugin` 或调用 `plugin_doctor` 对当前插件仓库执行 `R`（包结构）与 `K`（Cordis v4 + 0.4.1 PTC 契约）静态体检。

## 简介

`dsh-clinic` 是面向 DeepSeek Harness 插件的零依赖静态检查与无钥沙箱冒烟检测器：将质量核验拆分为四层可判读检查（`R` 包结构、`K` Cordis v4 契约、`D` 一次性沙箱冒烟、`CC` 生态集合站清单）以及补充宿主契约 `X`，输出六态结论（`pass` / `warn` / `info` / `skip` / `fail` / `error`）与七个确定性退出码（`0`–`6`）。

## 快速上手

1. 安装为 DSH 插件或直接以 CLI 运行：

```sh
dsh plugin --profile web add dsh-clinic
```

2. 离线运行静态门禁（无需装依赖、无需联网）：

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. 在 GitHub Actions 中作为只读门禁使用：直接引用仓库根目录的 `action.yml`（`uses: PerryLink/dsh-clinic@main`）或随包发布的 `plugin-doctor.yml`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **R｜包结构门禁（`R0`–`R9`）**：核查基础字段、激活门 `dsh.bundle.patch`、tarball 完整性、`cordis.patch.yml` 结构、入口导出、依赖口径、Node `^24.22.3 || >=26.13.1` 引擎基线（`R6`）、`files` 白名单、旧 rc peer 残留（`R8`）与零摩擦安装卫生（`R9`，禁 `postinstall` / 双锁文件 / `pnpm 11.x`）。
- **K｜Cordis 契约扫描（`K1`–`K17`）**：检测未声明 `inject`、`ctx` 序列化红线、未包 `ctx.effect` 的监听器/定时器、v3 遗留 API（`K7`）、waterfall `next()` 委托（`K10`，含 `tools/ptc-dispatch-log`）、内置及 PTC 保留工具名遮蔽（`K11`）、嵌套 activation spec（`K15`）以及热重载释放 / `.role("secret")` 扁平化 / Volatile 导入（`K17`）。
- **D｜无钥沙箱冒烟（`D0`–`D3`、`D9`）**：在临时目录执行 `npm pack`、`dsh plugin add`、`--dump-config` 与无钥 headless 启动，验证组合能顺利引导至模型请求阶段。
- **CC｜生态目录清单（`CC1`–`CC5`）与 X｜宿主契约（`X1`–`X5`）**：校验认证注册表、目录站约束、`dshWorkshop`、套件门禁与真实宿主版本求交；提供 `--format check` 三值契约视图与防静默通过（未知分组退出码 `2`，整组未真跑退出码 `6`）。

## 工作原理

![dsh-clinic 五路取证漏斗与退出码流程图](docs/assets/dsh-clinic-flow-v5-light.svg)

`dsh-clinic` 通过同一引擎同时服务 CLI（`doctor.mjs`）与 DSH 宿主半区（`plugin_doctor` 工具与 `/doctor` 命令）：`R` / `K` 只读源码树或 `lib/` 兜底目录，`D` 在独立临时沙箱验证安装与引导，最坏状态决定最终判定与 `0`–`6` 退出码。

## 命令、工具与界面

| 入口 | 类型 | 说明 |
| :--- | :--- | :--- |
| `dsh-clinic` | CLI 命令 | 零依赖插件检测器，输出人类可读报告、JSON 或三值契约与 `0`–`6` 退出码 |
| `plugin_doctor` | 模型工具 | 宿主内只读检测工具，降级时显式标注分组不冒充通过 |
| `/doctor` | 斜杠命令 | 在会话中触发插件自检并返回完整报告 |
| `action.yml` | GitHub Action | 开箱即用的 CI 门禁动作（支持 `only: R,K`） |

## 配置

完整参数说明见 [docs/configuration.md](docs/configuration.md)。`dsh-clinic` 自身无插件级 Config schema，通过 CLI 参数与工具入参控制：

| 参数 | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--repo <path>` | 必填 | 被检插件仓路径（源码树或已装包目录） |
| `--only <groups>` | 全部 | 指定分组：`R`、`K`、`D`、`CC`（推荐 ASCII 别名） |
| `--no-smoke` | 关闭 | 跳过动态沙箱冒烟，仅跑静态与清单 |
| `--dsh <version>` | peer 下限 | 冒烟使用的宿主版本 |
| `--json <path>` | 无 | 报告写入文件（`-` 写 stdout） |
| `--format check` | `doctor` | 输出三值契约视图（`PASS` / `WARN` / `FAIL`） |
| `--workspace <root>` | 自动 | 家族工作区根目录（供 `CC1`–`CC5` 与 `K14` 使用） |
| `--allow-degraded` | 关闭 | 显式接受整组未真跑（否则返回退出码 `6`） |
| `--no-nested-activation` | 开启 | 关闭 `K15` 嵌套 activation spec 检查 |

## 安全边界、权限与已知限制

- **非官方认证与安全审计**：`pass` 仅代表对应检查项未触发失败，不构成官方背书或安全认证；`dsh.standards` 默认为 `not-run` 占位。
- **静态检查零执行第三方代码**：`R` 与 `K` 仅静态读取仓库文件；仅在开启 `D` 组时才会在一次性临时沙箱中执行 `npm pack` 与无钥启动。
- **旧包迁移提醒**：若 profile 曾安装 `@perrylink/dsh-plugin-doctor`，请先卸载再安装 `dsh-clinic`，切勿同装导致 `id: plugin-doctor` 冲突。

## 兼容性

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1` `R0–R9` / `K1–K17` 规则与 fiber disposed 守卫）· Node `^24.22.3 || >=26.13.1` · 零运行时依赖 · 最近核验 `dsh-v0.4.1-alpha.1`（2026-12-29）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,808**（2026-11-01 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-clinic)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 优先采用自助门禁徽章（Path A）：将随包发布的 `plugin-doctor.yml` 复制到你的仓库 `.github/workflows/`，直接在 README 挂载自身 CI 状态徽章（详见 [FOR-ADOPTERS.md](FOR-ADOPTERS.md)）。
- 完整判据出处与历史扫描基线见 [SPEC.md](SPEC.md) 与 [SURVEY.md](SURVEY.md)。

## FAQ

- **为什么退出码 6 很重要？** 当请求的检查组整组 `skip`（例如目录既无 `src/` 也无 `lib/`）时返回 `6`，防止空跑被当成 CI 绿灯。
- **能否直接在 CI 里离线跑？** 可以，使用 `--only R,K --no-smoke` 即可纯离线执行静态检查。
- **`dsh-plugin-doctor` 裸名包是同一个项目吗？** 不是，npm 裸名 `dsh-plugin-doctor` 属于其他作者；请始终使用 `dsh-clinic`。

## 生态与互操作

`dsh-clinic` 属于 PerryLink DSH 插件家族，与 `dsh-codemod`、`dsh-test-drive`、`dsh-score` 组成完整开发验收链路；全家族 99 款插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
npm test
npm run check:readmes
```

许可证：[Apache-2.0](LICENSE)。

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-clinic) · [npm](https://www.npmjs.com/package/dsh-clinic)
<!-- /automd:footer -->
