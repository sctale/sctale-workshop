# SPEC：OpenCode Mobile 升版 0.9.25（2027-01-02）

## 目标

把 `sctale/opencode-mobile` v0.9.25（修复会话记录上方旧历史显示不全：首屏内容不足一屏时自动逐页补齐更早历史）登记到工坊站点的 `opencode-mobile` 条目并发布。

## 发布事实（取自 GitHub Release）

- 仓库：`https://github.com/sctale/opencode-mobile`，tag `v0.9.25`，publishedAt `2027-01-02T14:27:15Z`（页面 `https://github.com/sctale/opencode-mobile/releases/tag/v0.9.25`）
- 资产：`opencode-mobile-v0.9.25.apk`，151,245,932 字节 = 144.2 MB
- 下载直链：`https://github.com/sctale/opencode-mobile/releases/download/v0.9.25/opencode-mobile-v0.9.25.apk`
- 包名 `ai.opencode.mobilecode`，versionName `0.9.25`，versionCode `90025`，独立 release 签名（与官方版不同，与 v0.9.24 同签名可覆盖）

## 改动清单

- [ ] `site-data.js` 的 `opencode-mobile` 条目：`release` 更新为上述事实（`version` / `date` / `at` / `size` / `download` / `page` / `notes` 3 条），`description` 与 `highlights` 补上 0.9.25 会话历史自动补页说明（作品数不变，`index.html` 手写文案无需改）。
- [ ] 本 SPEC；`python build_xhtml.py` 生成并校验 `live.xhtml` / `index.xhtml`。
- [ ] `bash deploy.sh v2027.01.02-11` 提交、推送 main 与快照 tag、部署 Cloudflare Pages、逐项 purge jsDelivr。

## 验收

- [ ] 线上（Cloudflare 主入口与 jsDelivr `@main`）`site-data.js` 含 `opencode-mobile` `0.9.25`、大小 `144.2 MB`、下载直链与页面链接为 v0.9.25。
- [ ] `verify.py` 输出 `VERIFY_OK`；快照 `v2027.01.02-11` 可访问。
