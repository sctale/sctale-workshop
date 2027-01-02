# SPEC：新增 OpenCode Mobile 社区分支（2027-01-02）

## 目标

把刚发布到 `sctale/opencode-mobile` 的 Android 社区分支（v0.9.24，离线听写改为内置 tinyasr 模型）上架 SCTale 工坊，归入工具板块。

## 发布事实（取自 GitHub Release）

- 仓库：`https://github.com/sctale/opencode-mobile`，tag `v0.9.24`，publishedAt `2027-01-02T04:53:17Z`（页面 `https://github.com/sctale/opencode-mobile/releases/tag/v0.9.24`）
- 资产：`opencode-mobile-v0.9.24.apk`，151,245,932 字节 = 144.2 MB
- 下载直链：`https://github.com/sctale/opencode-mobile/releases/download/v0.9.24/opencode-mobile-v0.9.24.apk`
- 包名 `ai.opencode.mobilecode`，versionName `0.9.24`，versionCode `90024`，独立 release 签名（与官方版不同）

## 改动清单

- [x] `assets/icons/opencode-mobile.png`：256×256 RGBA，按仓库 `ios/AppIcon.icon` 的 logo.svg（白框 + 灰块）与背景色 `#131010` 用 Pillow 绘制。
- [x] `site-data.js` 追加 `opencode-mobile`（`tool`，`latin: "社区分支"`，`tint: "#7C8B99"`，`shots: []`，`release` 为上述事实，`notes` 3 条）。
- [x] `index.html` 同步手写文案：meta / og description、hero lede、`stat-tools` 7→8、工具板块简介、关于（十二件作品：四款游戏、八件工具，提到 OpenCode Mobile 社区分支）、noscript 列表补一条。
- [x] 本 SPEC；`python build_xhtml.py` 生成并校验 `live.xhtml` / `index.xhtml`。
- [x] `bash deploy.sh v2027.01.02-6` 提交、推送 main 与快照 tag、逐项 purge，并运行 `verify.py`（期望 `VERIFY_OK`）。

## 验收

- 线上 `site-data.js` 含 `opencode-mobile`，版本 `0.9.24`、大小 `144.2 MB`、下载直链可 200 下载。
- `verify.py` 输出 `VERIFY_OK`；固定主入口 `@main/live.xhtml` 渲染 12 件作品（4 游戏 + 8 工具）、新条目排在工具首位与「最近更新」。
- 同时刻（2027-01-02T04:53:17Z）晚于 DSH Go 2.5.3（03:19:56Z），hero 最新更新自动切到 OpenCode Mobile。
