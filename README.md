# SCTale 工坊

静态作品展示/下载页（纯 HTML/CSS/JS，无构建工具）。内容唯一来源是 `site-data.js`，`index.html` / `styles.css` / `app.js` 为模板。

## 线上地址（2027-01-01 起，不再依赖 Qoder 站点）

- **主入口（jsDelivr，国内可访问）**：
  `https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@v2027.01.01-1/index.xhtml`
- 备用 jsDelivr 节点（同一份内容）：
  - `https://fastly.jsdelivr.net/gh/sctale/sctale-workshop@v2027.01.01-1/index.xhtml`
  - `https://gcore.jsdelivr.net/gh/sctale/sctale-workshop@v2027.01.01-1/index.xhtml`
  - `https://testingcf.jsdelivr.net/gh/sctale/sctale-workshop@v2027.01.01-1/index.xhtml`
- GitHub Pages（海外 / 备份，使用 `index.html`）：
  `https://sctale.github.io/sctale-workshop/`

> 为什么入口是 `.xhtml`：jsDelivr 对 `.html` 强制 `text/plain`（只显示源码），而 `.xhtml`
> 按 `application/xhtml+xml` 正常渲染；页面里的相对资源（CSS / JS / 图片）都走同一个 jsDelivr CDN，
> 国内访问稳定。`index.xhtml` 由 `build_xhtml.py` 从 `index.html` 自动生成，不要手改。

## 目录

- `site-data.js` — 作品数据（版本、下载直链、更新要点、镜像节点）
- `index.html` — 原 HTML 入口（GitHub Pages / 本地预览用）
- `index.xhtml` — 由 `index.html` 生成的 XHTML 入口（jsDelivr 线上用，随提交入库）
- `assets/` — 图标、封面、截图
- `dist/` — 本地构建产物（不入库，用于本地预览）
- `specs/` — 站点改动 SPEC
- `build_xhtml.py` — 生成并校验 `index.xhtml`
- `deploy.sh` — 一键发布（生成 xhtml → 提交 → 推送 → 打 tag）

## 发版流程

1. 修改 `site-data.js` 对应作品的 `release` 段（版本、日期、`release.at`、大小、下载直链、`notes`）。
2. 运行 `bash deploy.sh <tag>`（例如 `bash deploy.sh v2027.02.01`）：
   - `python build_xhtml.py` 生成并校验 `index.xhtml`
   - 提交并推送 `main` 与 tag（jsDelivr 按 tag 永久缓存，新 tag 立即刷新；`@main` 有缓存延迟，不要用于线上链接）
3. 验收：`index.xhtml` 应为 200 且 `Content-Type: application/xhtml+xml`，`site-data.js` 内含目标版本号，
   四个 jsDelivr 节点都可用。

国内下载 APK 走 `site-data.js` 顶层 `mirrors`（gh-proxy.com 推荐、ghproxy.net 备用），两条都要保留；APK 本体只放 GitHub Releases，不上传站点。
