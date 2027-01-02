# SPEC：站点改用 Cloudflare Pages 单入口（2027-01-02）

## 目标

按用户要求移除站点技能与发布脚本中的 jsDelivr，只使用 Cloudflare Pages 固定主入口 `https://sctale-workshop.pages.dev/`。

## 改动清单

- [x] `deploy.sh`：移除 tag 参数/tag 推送、jsDelivr purge 与备用输出；只保留 site-data 校验、兼容 xhtml 生成、提交推送 main、Cloudflare Pages 部署与主入口检查；凭据缺失或部署失败报错退出。
- [x] `verify.py`：移除 jsDelivr 三节点/tag 检查；只校验 Cloudflare 主入口 200 text/html、动态壳且与本地 `index.html` 一致、`site-data.js` 与本地一致、所有跟踪站点文件在 Cloudflare 上返回 200。
- [x] 用户级技能 `C:\Users\HAOHAO\.agents\skills\sctale-workshop-publish\SKILL.md` 重写为 Cloudflare-only 流程（不再提 jsDelivr / purge / tag 快照 / 备用链接）。
- [x] `README.md` 仅保留 Cloudflare 固定主入口与对应发布/验收流程；旧 xhtml 文件仅标注为历史兼容。
- [x] 语法检查：`bash -n deploy.sh`、`python -m py_compile verify.py`。
- [x] 运行 `bash deploy.sh` 验证 Cloudflare-only 流程并推送 main；运行 `verify.py` 输出 `VERIFY_OK`。
- [x] 确认仓库无凭据/临时目录入库。

## 验收标准

- 用户级技能、`README.md`、`deploy.sh`、`verify.py` 中不再包含 jsDelivr 线上流程。
- `https://sctale-workshop.pages.dev/` 返回 200 `text/html` 且与本地 `index.html` 一致，动态壳加载最新 `site-data.js`。
- `verify.py` 输出 `VERIFY_OK` 且只包含 Cloudflare 检查。
