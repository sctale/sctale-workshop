# SCTale 工坊

静态作品展示/下载页（纯 HTML/CSS/JS，无构建工具），内容唯一来源：`site-data.js`，`index.html` / `styles.css` / `app.js` 为模板。

## 线上地址（固定，Cloudflare Pages）

- **固定主入口（唯一线上入口）：**
  `https://sctale-workshop.pages.dev/`
  - Cloudflare Pages 项目 `sctale-workshop`，根路径直接提供 `index.html`
  - 响应头 `Cache-Control: public, max-age=0, must-revalidate`，部署即生效；无需 purge、无限流
- 旧 jsDelivr / GitHub Pages 链接已不再使用；`live.xhtml` / `index.xhtml` 仅保留作历史兼容文件，不再作为线上入口。

> 更新机制：`index.html` 是固定壳，每次访问由内联脚本以当前时间戳 `?v=<Date.now()>` 动态加载
> `styles.css`、`site-data.js`，再加载 `app.js`。所以内容发布后普通刷新即可拿最新；
> 只有修改入口壳本身时，已缓存旧壳的浏览器首次需要 `Ctrl+F5` 强制刷新。

## 目录

- `site-data.js` — 作品数据（版本、亮点、下载链接、镜像节点）
- `index.html` — 固定 HTML 入口（Cloudflare Pages 主入口）
- `live.xhtml` / `index.xhtml` — 历史兼容文件（由 `build_xhtml.py` 从 `index.html` 生成）
- `assets/` — 图标、封面、截图
- `specs/` — 站点改动的 SPEC
- `build_xhtml.py` — 生成并校验历史 xhtml
- `deploy.sh` — 一键发布到 Cloudflare Pages（校验 → 提交推送 main → wrangler 上传）

## 发版流程

1. 修改 `site-data.js` 对应作品的 `release` 段（版本、日期、`release.at`、APK 大小、直接下载链接、`notes`）。
2. 运行 `bash deploy.sh`（无需 tag 参数）：
   - 生成兼容 xhtml（历史文件）
   - 校验 `site-data.js` 并打印作品数与版本
   - 提交并推送 `main`
   - 从 `../ai_key.env` 读取 Cloudflare 凭据（不打印、不入库）并调用 `wrangler pages deploy` 部署 Cloudflare Pages 项目 `sctale-workshop`
   - 检查固定主入口返回 200
3. 验证：运行 `python C:\Users\HAOHAO\.agents\skills\sctale-workshop-publish\scripts\verify.py`，应输出 `VERIFY_OK`（Cloudflare 主入口为 200 `text/html`、动态壳与本地 `index.html` 一致、`site-data.js` 与本地一致、全部站点文件 200）。

国内 APK 镜像写在 `site-data.js` 顶层 `mirrors`（gh-proxy.com 推荐、ghproxy.net 备用，两条都要保留）。APK 本体只放 GitHub Releases，不上传站点。
