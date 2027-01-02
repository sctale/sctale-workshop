# SCTale 工坊

静态作品展示/下载页（纯 HTML/CSS/JS，无构建工具）。内容唯一来源是 `site-data.js`，`index.html` / `styles.css` / `app.js` 为模板。

## 线上地址（固定网址，2027-01-02 起）

- **固定主入口（Cloudflare Pages，全球 CDN，无 purge/限流）：**
  `https://sctale-workshop.pages.dev/`
- 固定备用入口（jsDelivr `@main`，国内可访问）：
  `https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@main/live.xhtml`
  - 固定备用 jsDelivr 节点（同一份内容、同一路径）：
    - `https://fastly.jsdelivr.net/gh/sctale/sctale-workshop@main/live.xhtml`
    - `https://testingcf.jsdelivr.net/gh/sctale/sctale-workshop@main/live.xhtml`
    - 注：`gcore.jsdelivr.net` 等节点曾长期缓存旧 `index.xhtml` 且不随 purge 更新，不作为推荐备用入口。
- 固定海外备份（GitHub Pages，使用 `index.html`）：
  `https://sctale.github.io/sctale-workshop/`
- 旧入口 `https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@main/index.xhtml` 仅为兼容保留，部分 CDN 边缘可能仍缓存旧版，不再推荐。
- 版本快照（可选，不可变归档）：每次发布创建的 tag 可通过
  `https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@<tag>/live.xhtml` 访问；
  tag 只用于回滚/归档，**不是日常入口**。

> Cloudflare Pages 根路径直接提供 `index.html`（`Cache-Control: public, max-age=0, must-revalidate`），
> 每次发布后刷新即可拿到最新版本，无需 purge。jsDelivr 对 `.html` 强制 `text/plain`，所以其备用入口
> 仍使用 `.xhtml`（`live.xhtml` / `index.xhtml` 由 `build_xhtml.py` 从 `index.html` 自动生成，不要手改）。
>
> 更新机制：入口是固定“壳”，每次访问时由内联脚本用当前时间戳 `?v=<Date.now()>` 动态加载
> `styles.css`、`site-data.js`、`app.js`，因此即使入口 HTML 被浏览器缓存，页面内容仍会随最新发布更新。
> 已经缓存旧版入口的浏览器首次需按 `Ctrl+F5` 强制刷新（或打开带一次性查询参数的固定入口地址）以获取新壳。

## 目录

- `site-data.js` — 作品数据（版本、下载直链、更新要点、镜像节点）
- `index.html` — 主 HTML 入口（GitHub Pages / 本地预览用）
- `live.xhtml` — 固定主入口（由 `index.html` 生成的 XHTML，jsDelivr 线上用，随提交入库）
- `index.xhtml` — 兼容旧入口（与 `live.xhtml` 内容相同，随提交入库）
- `assets/` — 图标、封面、截图
- `dist/` — 本地构建产物（不入库，用于本地预览）
- `specs/` — 站点改动 SPEC
- `build_xhtml.py` — 生成并校验 `index.xhtml`
- `deploy.sh` — 一键发布（生成 xhtml → 提交 → 推送 main → 推 tag → Cloudflare Pages 部署 → purge jsDelivr `@main`）

## 发版流程

1. 修改 `site-data.js` 对应作品的 `release` 段（版本、日期、`release.at`、大小、下载直链、`notes`）。
2. 运行 `bash deploy.sh <tag>`（例如 `bash deploy.sh v2027.02.01`；不传 tag 时按日期自动生成唯一 tag）：
   - `python build_xhtml.py` 生成并校验 `live.xhtml` 与 `index.xhtml`
   - 提交并推送 `main`，创建并推送不可变快照 tag
   - 用 `wrangler pages deploy` 发布到 Cloudflare Pages 项目 `sctale-workshop`（凭据从仓库外 `../ai_key.env` 读取，不打印/不入库；缺失时跳过并告警）
   - 逐项调用 jsDelivr purge 清理 `@main` 缓存（入口 `live.xhtml`、`index.xhtml`、`site-data.js`、`app.js`、`styles.css` 与本次变更站点文件）
3. 验收：运行 `python C:\Users\HAOHAO\.agents\skills\sctale-workshop-publish\scripts\verify.py`；应为
   `VERIFY_OK`：Cloudflare 主入口与本地 `index.html` / `site-data.js` 一致且含动态壳标记；固定备用入口 `live.xhtml`
   在 3 个已验证 jsDelivr 节点均为 200 + `application/xhtml+xml`（含动态壳标记），线上 `site-data.js` / `live.xhtml`
   与本地一致，全部站点文件 200。

国内下载 APK 走 `site-data.js` 顶层 `mirrors`（gh-proxy.com 推荐、ghproxy.net 备用），两条都要保留；APK 本体只放 GitHub Releases，不上传站点。
