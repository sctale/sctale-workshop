# SPEC：固定主入口动态加载（2027-01-02）

## 目标

只用固定主入口 `@main/index.xhtml` 访问，每次发布后不更换网址即可同步最新内容，避免 jsDelivr `@main` 的浏览器 7 天强缓存导致页面滞后。

## 方案

- `index.html` 改为固定“壳”：`styles.css`、`site-data.js`、`app.js` 由内联脚本按每次访问时间戳 `?v=<Date.now()>` 动态加载（`site-data.js` 加载完再加载 `app.js`），统一使用 `window.__SCTALE_VERSION__`。
- `index.xhtml` 仍由 `build_xhtml.py` 生成并做 XML 合法性校验。
- `deploy.sh` 仍逐项 purge `@main` 的入口与变更文件，保证 CDN 侧是最新内容。
- 已经缓存旧版入口 HTML 的浏览器，首次需要强制刷新（或打开带一次性查询参数的固定入口地址）以取得新壳；之后普通刷新即可拿最新内容。

## 改动清单

- [x] `index.html` 动态加载 CSS/JS（兼容 XHTML：使用 `createElementNS`，避免裸 `<`/`&`）
- [x] `build_xhtml.py` 生成合法 `index.xhtml`（11025 字节）
- [x] 本地 HTTP 服务 + 无头 Edge 验证：动态 CSS/JS 带同一 `v=` 版本号，页面渲染 11 件作品（taparena 等），tapledger 0.12.11 出现在 DOM
- [x] `verify.py` 增加动态壳标记校验，固定入口继续校验与本地 `index.xhtml` 字节一致
- [x] `README.md` 与 `sctale-workshop-publish/SKILL.md` 更新固定入口机制说明
- [ ] 提交并发布新 tag，逐项 purge 并运行 `verify.py`
- [ ] 真实 CDN/浏览器复验固定主入口

## 验收

- 4 个 jsDelivr 节点 `@main/index.xhtml` 返回 200 + `application/xhtml+xml`，内容含动态壳标记且与本地一致。
- 页面动态请求的 `styles.css?v=`、`site-data.js?v=`、`app.js?v=` 均成功，页面正常渲染。
- 后续仅改 `site-data.js` 发布后，不更换网址、普通刷新固定入口即可看到新内容。
- `verify.py` 输出 `VERIFY_OK`。
