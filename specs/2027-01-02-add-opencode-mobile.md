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
- [x] `bash deploy.sh v2027.01.02-6` 提交（`1d5f920`）、推送 main 与快照 tag、逐项 purge；快照 `verify.py v2027.01.02-6` 输出 `VERIFY_OK`。

## 验收

- [x] 线上 `site-data.js` 含 `opencode-mobile`（`tool`），版本 `0.9.24`、大小 `144.2 MB`、下载直链 `HEAD` 返回 200 `application/vnd.android.package-archive`。
- [x] `verify.py` 输出 `VERIFY_OK`；渲染 12 件作品（4 游戏 + 8 工具），新增图标与条目在线上可访问。
- [x] 发布时（2027-01-02T04:53:17Z）晚于 DSH Go 2.5.3，hero「最近更新」当时切到 OpenCode Mobile；随后 DSH Go 2.6.0（06:13:40Z）上架后「最近更新」为 DSH Go 2.6.0，属正常按时间排序。

## 最终验收补记（技能迁移到 Cloudflare Pages 后）

- 技能更新为主入口 Cloudflare Pages（`https://sctale-workshop.pages.dev/`）+ jsDelivr 备用后，站点由后续发布 `v2027.01.02-7` / `v2027.01.02-8` 部署；本条目保留在 `site-data.js` 与 `index.html` 文案中。
- 补跑 `purge` jsDelivr `@main/site-data.js` 一次，`verify.py` 输出 `VERIFY_OK`：Cloudflare 主入口 `200 text/html` 11222 B 与本地一致、Cloudflare `site-data.js` 29037 B 与本地一致；jsDelivr `cdn` `@main/live.xhtml` 11298 B、`site-data.js` 29037 B 与本地一致；`fastly`/`testingcf` 旧壳（11025 B）仅 `WARN`（动态壳仍加载最新数据）；站点文件 42/42 在 CDN 可用；版本列表含 `opencode-mobile=0.9.24`。
