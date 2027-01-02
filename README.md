# SCTale 工坊

静态作品展示/下载页（纯 HTML/CSS/JS，无构建工具）。内容唯一来源是 `site-data.js`，`index.html` / `styles.css` / `app.js` 为模板。

## 线上地址（固定网址，2027-01-01 起）

- **固定主入口（jsDelivr `@main`，国内可访问）：**
  `https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@main/index.xhtml`
- 固定备用 jsDelivr 节点（同一份内容、同一路径）：
  - `https://fastly.jsdelivr.net/gh/sctale/sctale-workshop@main/index.xhtml`
  - `https://gcore.jsdelivr.net/gh/sctale/sctale-workshop@main/index.xhtml`
  - `https://testingcf.jsdelivr.net/gh/sctale/sctale-workshop@main/index.xhtml`
- 固定海外备份（GitHub Pages，使用 `index.html`）：
  `https://sctale.github.io/sctale-workshop/`
- 版本快照（可选，不可变归档）：每次发布创建的 tag 可通过
  `https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@<tag>/index.xhtml` 访问；
  tag 只用于回滚/归档，**不是日常入口**。

> 为什么入口是 `.xhtml`：jsDelivr 对 `.html` 强制 `text/plain`（只显示源码），`.xhtml`
> 返回 `application/xhtml+xml` 正常渲染；页面里的相对资源（CSS / JS / 图片）都走同一个 jsDelivr CDN。
> `index.xhtml` 由 `build_xhtml.py` 从 `index.html` 自动生成，不要手改。
>
> 更新机制：`deploy.sh` 推送 `main` 后会逐项清理 jsDelivr `@main` 缓存。入口 `index.html` 是固定“壳”，
> 每次访问时由内联脚本用当前时间戳 `?v=<Date.now()>` 动态加载 `styles.css`、`site-data.js`、`app.js`，
> 因此即使入口 HTML 被浏览器缓存 7 天，页面内容仍会随最新发布更新。
> 已经缓存旧版入口的浏览器首次需按 `Ctrl+F5` 强制刷新（或打开带一次性查询参数的固定入口地址）以获取新壳。

## 目录

- `site-data.js` — 作品数据（版本、下载直链、更新要点、镜像节点）
- `index.html` — 主 HTML 入口（GitHub Pages / 本地预览用）
- `index.xhtml` — 由 `index.html` 生成的 XHTML 入口（jsDelivr 线上用，随提交入库）
- `assets/` — 图标、封面、截图
- `dist/` — 本地构建产物（不入库，用于本地预览）
- `specs/` — 站点改动 SPEC
- `build_xhtml.py` — 生成并校验 `index.xhtml`
- `deploy.sh` — 一键发布（生成 xhtml → 提交 → 推送 main → 推 tag → purge `@main`）

## 发版流程

1. 修改 `site-data.js` 对应作品的 `release` 段（版本、日期、`release.at`、大小、下载直链、`notes`）。
2. 运行 `bash deploy.sh <tag>`（例如 `bash deploy.sh v2027.02.01`；不传 tag 时按日期自动生成唯一 tag）：
   - `python build_xhtml.py` 生成并校验 `index.xhtml`
   - 提交并推送 `main`，创建并推送不可变快照 tag
   - 逐项调用 jsDelivr purge 清理 `@main` 缓存（入口 `index.xhtml`、`site-data.js`、`app.js`、`styles.css` 与本次变更站点文件）
3. 验收：运行 `python C:\Users\HAOHAO\.agents\skills\sctale-workshop-publish\scripts\verify.py`；应为
   `VERIFY_OK`：固定入口在 4 个 jsDelivr 节点均为 200 + `application/xhtml+xml`，
   线上 `site-data.js` / `index.xhtml` 与本地一致，全部站点文件 200。

国内下载 APK 走 `site-data.js` 顶层 `mirrors`（gh-proxy.com 推荐、ghproxy.net 备用），两条都要保留；APK 本体只放 GitHub Releases，不上传站点。
