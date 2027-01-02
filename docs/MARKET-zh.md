# dsh-clinic — DSH 插件零依赖静态检查与无钥沙箱冒烟检测器

> 一次运行验收一个 DSH 插件——从包结构、Cordis 契约到沙箱启动与目录清单。

## 一句话安装

```sh
dsh plugin --profile web add dsh-clinic
```

> 工具链收敛提示：本工具能力已并入统一开发 CLI `dsh-dev`（新项目推荐 `npx dsh-dev clinic`）；本仓库保留为历史兼容入口。请勿与第三方裸名包 `dsh-plugin-doctor` 混淆。

## 适用场景

- 插件作者在发版前一次检出包结构（`R0`–`R9`）、Cordis v4 / 0.4.1 PTC 契约（`K1`–`K17`）、无钥沙箱冒烟（`D0`–`D3`、`D9`）与生态目录清单（`CC1`–`CC5`）问题。
- 团队在 CI（GitHub Actions `action.yml` / `plugin-doctor.yml`）中运行零依赖离线门禁，依靠 `0`–`6` 确定性退出码防止空跑绿灯。

## 核心亮点

- **四层可判读检查 + 宿主契约 `X`**：覆盖 `R` 包结构、`K` Cordis 契约、`D` 一次性临时沙箱冒烟与 `CC` 生态集合站清单，输出六态结论与 `0`–`6` 退出码。
- **防静默通过**：未知分组返回退出码 `2`，整组未真跑默认返回退出码 `6`（除非显式 `--allow-degraded`）。
- **静态检查零执行第三方代码**：`R` 与 `K` 纯静态只读源码树；仅在开启 `D` 组时才在隔离临时目录执行 `npm pack` 与无钥启动。
- **双形态统一引擎**：同时提供 `dsh-clinic` CLI、`plugin_doctor` 工具、`/doctor` 斜杠命令与 `action.yml` GitHub Action。

## 快速上手

1. 安装插件：`dsh plugin --profile web add dsh-clinic`。
2. 离线静态体检：`npx dsh-clinic --repo . --no-smoke --only R,K`。
3. 会话内运行 `/doctor ./my-plugin` 或调用 `plugin_doctor`。

## 流程架构

- ![dsh-clinic 五路取证漏斗与退出码流程图](assets/dsh-clinic-flow-v5-light.svg)

## 兼容性与许可证

- DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · 零运行时依赖 · 许可证 `Apache-2.0`
- 完整文档见 `README.md`、`docs/configuration.md` 与 `SPEC.md`。
