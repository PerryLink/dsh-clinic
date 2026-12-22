# dsh-clinic 配置与参数参考

`dsh-clinic` 不声明插件级 Schemastery `Config`，所有可调项均为 CLI 参数与宿主工具 `plugin_doctor` 参数。

| 参数 | 默认值 | 说明 |
| :--- | :--- | :--- |
| `--repo <path>` | 必填 | 被检插件仓库路径（源码树或已装包目录） |
| `--only <groups>` | 全部 | 指定检查分组：`R`、`K`、`D`、`CC`（推荐使用 ASCII 别名） |
| `--no-smoke` | 关闭 | 跳过动态沙箱冒烟，仅跑静态检查与清单 |
| `--dsh <version>` | peer 下限 | 沙箱冒烟使用的 DSH 宿主版本 |
| `--json <path>` | 无 | 将 JSON 报告写入文件（`-` 表示输出到 stdout） |
| `--format check` | `doctor` | 输出生态通用三值契约视图（`PASS` / `WARN` / `FAIL`） |
| `--workspace <root>` | 自动推导 | 兄弟仓所在家族工作区目录（供 `CC1`–`CC5` 与 `K14` 使用） |
| `--allow-degraded` | 关闭 | 显式接受整组未真跑（否则返回退出码 `6`） |
| `--no-nested-activation` | 开启 | 关闭 `K15` 嵌套 activation spec 检查 |
