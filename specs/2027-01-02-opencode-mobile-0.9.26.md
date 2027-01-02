# SPEC：工坊更新 opencode-mobile 0.9.26（连接电脑端加速）

- 日期：2027-01-02
- 上游事实来源：`gh release view v0.9.26 -R sctale/opencode-mobile --json tagName,publishedAt,assets` → tag `v0.9.26`，publishedAt `2027-01-02T15:32:02Z`，资产 `opencode-mobile-v0.9.26.apk` 151,245,932 字节（144.2 MB）。

## 改动

- [x] `site-data.js` 的 `opencode-mobile` 条目：`release.version` 0.9.25 → 0.9.26、`at` 2027-01-02T15:32:02Z、`download` / `page` 指向 v0.9.26、notes 更新为连接加速事实（回前台保留地址、持久化上次地址、直连优先竞速、去首屏防抖、连接时间线）、description 与第 4 条 highlight 同步更新。
- [x] `node` 校验 site-data.js：12 件作品、8 件工具、opencode-mobile version 0.9.26、4 条 highlights、3 条 notes、描述与新下载链接存在。
- [x] `python build_xhtml.py`：index.xhtml / live.xhtml 11298 字节，XML well-formed（内容未变）。
- [ ] `bash deploy.sh` 提交并部署 Cloudflare Pages，推送 main。
- [ ] `verify.py` 输出 `VERIFY_OK`（主入口与 site-data.js 与本地一致，opencode-mobile=0.9.26）。
- [ ] 回填本 SPEC 并提交推送 main。
