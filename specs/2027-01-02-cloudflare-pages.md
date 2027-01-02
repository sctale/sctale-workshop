# SPEC：Cloudflare Pages 固定主入口（2027-01-02）

## 目标
- 用 Cloudflare Pages 提供固定、国内可访问、无需手动 purge 的主入口：`https://sctale-workshop.pages.dev/`
- 发布时一次自动部署 Cloudflare Pages，并保留 jsDelivr（`live.xhtml`）与 GitHub Pages 作为备用/海外备份。

## 范围
- 只涉及 `D:\V-Coding\sctale-workshop` 与用户级技能 `sctale-workshop-publish`。
- 不改站点内容数据；不写入、不打印任何 Cloudflare 凭据。

## 改动清单
- [x] 在 Cloudflare 账户下创建 Pages 项目 `sctale-workshop`（production branch `main`，默认域名 `sctale-workshop.pages.dev`）
- [x] 首次 direct upload 部署站点静态文件（42 个文件，排除 `.git`/`specs`/文档/脚本）
- [x] 验证 Cloudflare 主入口内容与响应头：200 `text/html`、`Cache-Control: public, max-age=0, must-revalidate`、与本地 `index.html` 一致
- [x] 真实浏览器复验 `https://sctale-workshop.pages.dev/`：动态壳 `?v=`、卡片数量、详情弹窗、下载弹窗 3 条链接、0 console error
- [x] `deploy.sh` 增加 Cloudflare Pages 发布步骤（从 `../ai_key.env` 读取凭据到进程环境变量，不打印；`wrangler pages deploy` 暂存目录上传；失败仅告警不阻断备用入口）
- [x] `verify.py` 默认验证 Cloudflare 主入口（index.html 动态壳/与本地一致、site-data.js 与本地一致）+ jsDelivr 3 节点备用；`VERIFY_OK` 输出 PRIMARY
- [x] 更新 `README.md` 与用户级 `SKILL.md` 主入口/流程/验收说明（Cloudflare 主入口，jsDelivr 备用，GitHub Pages 备份）
- [x] 语法检查 `bash -n deploy.sh`、`python -m py_compile verify.py`
- [x] 运行 `bash deploy.sh` 验证自动部署 Cloudflare + jsDelivr purge + 新快照 tag（`v2027.01.02-7` / `3ba3bec`），工作区提交推送（后续脚本/文档修正另行提交）
- [x] 运行 `verify.py` 输出 `VERIFY_OK`，并确认仓库中不含 `ai_key.env` 与暂存目录
- [x] 清理 wrangler 本地状态：`.wrangler/` 加入 `.gitignore`，Cloudflare 发布改在临时 stage 目录内执行以免污染仓库
- [x] 备用节点验收细化：Cloudflare 主入口与 jsDelivr `cdn` 严格与本地一致；`fastly`/`testingcf` 仅要求返回含动态壳的 `live.xhtml`（旧 shell 缓存 WARN 不阻塞，仍加载最新数据）

## 验收标准
- `https://sctale-workshop.pages.dev/` 返回 200 `text/html`，与本地 `index.html` 一致，含动态壳标记，普通刷新即最新内容。
- `https://cdn.jsdelivr.net/gh/sctale/sctale-workshop@main/live.xhtml` 与本地一致；fastly/testingcf 备用返回含动态壳的入口（旧 shell 缓存只 WARN）。
- `verify.py` 输出 `VERIFY_OK`，包含 PRIMARY Cloudflare 与 MIRROR 备用。
- 发布脚本无凭据泄露，凭据文件未入库。

## 验证
- `python "C:\Users\HAOHAO\.agents\skills\sctale-workshop-publish\scripts\verify.py"`
- 浏览器打开 `https://sctale-workshop.pages.dev/` 检查卡片/详情/下载弹窗与 console error 为空。
