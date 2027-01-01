# SCTale 工坊

静态作品展示/下载页（纯 HTML/CSS/JS，无构建工具）。内容唯一来源是 `site-data.js`，`index.html` / `styles.css` / `app.js` 为模板。

## 线上地址

- 主入口（jsDelivr，国内可访问）：
  `https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@v2027.01.01/index.html`
- 备用 CDN 节点（同一份内容）：
  - `https://fastly.jsdelivr.net/gh/sctale/sctale-workshop@v2027.01.01/index.html`
  - `https://gcore.jsdelivr.net/gh/sctale/sctale-workshop@v2027.01.01/index.html`
  - `https://raw.githack.com/sctale/sctale-workshop/v2027.01.01/index.html`
- GitHub Pages（海外/备份）：
  `https://sctale.github.io/sctale-workshop/`

## 目录

- `site-data.js` — 作品数据（版本、下载直链、更新要点、镜像节点）
- `assets/` — 图标、封面、截图
- `dist/` — 本地构建产物（不入库，用于 GitHub Pages 手动部署或本地预览）
- `specs/` — 站点改动 SPEC
- `deploy.sh` — 一键发布脚本（重建 dist → 提交 → 推送 → 打 tag → 刷新 CDN）

## 发版流程

1. 修改 `site-data.js` 对应作品的 `release` 段（版本、日期、`release.at`、大小、下载直链、`notes`）。
2. 运行 `bash deploy.sh <tag>`（例如 `bash deploy.sh v2027.01.01`）：
   - 用 `../..` 的 `sync-dist.sh` 规则重建 `dist/`
   - 本地校验 `site-data.js` 版本与直链
   - 提交并推送 `main` 与指定 tag
   - jsDelivr 按 tag 缓存，推送后新 tag 立即生效（`@main` 有缓存延迟，推荐用 tag）
3. 验收：curl 主入口 `index.html` 与 `site-data.js` 应为 200，`site-data.js` 内含目标版本号。

国内下载 APK 走 `site-data.js` 顶层 `mirrors`（gh-proxy.com 推荐、ghproxy.net 备用），两条都要保留；APK 本体只放 GitHub Releases，不上传站点。
