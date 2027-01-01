# SPEC：工坊同步防晕车助手 v0.5.1

- 日期：2026-12-29
- 触发：`anti-motion-sickness` 发布 v0.5.1（复审整改）
- 范围：只改 `site-data.js` 里 `anti-motion-sickness` 的 `release` 段；不动模板与文案

## 改动

- [x] `release.version` 0.5.0 → 0.5.1；`date` 2026-12-29；`at` 2026-12-29T11:45:31Z（GitHub `publishedAt`）
- [x] `size` 65.3 MB → 65.4 MB（68,529,965 字节）
- [x] `download` / `page` 指向 v0.5.1 的资产与 tag
- [x] `notes` 换成 v0.5.1 的三条事实（主题图标 alpha 修复 / 预览跟随灵敏度 + 清单收起 / 退后台暂停检测 + 磁贴名统一）

## 验证

- [x] `sync-dist.sh` 重建 dist
- [x] `verify-site.mjs`：9 个作品数据结构 OK、2 条节点齐全、dist 同步 OK、GitHub 直链 9/9 200、gh-proxy.com 9/9 可用
- [ ] ghfast.top：本机 SSL 连接失败（`curl` → 000 / SSL_ERROR_SYSCALL），按既定规则保留为备用节点、不删除 —— 属已知本机不可达，记录为未通过项
- [x] `prepare_site` → written → `publish_site` → `get_publish_status` published:true / publication_completed
- [x] 线上 `site-data.js` 已含 `version: "0.5.1"` 与新下载直链；首页 200

## 发布记录

- actionId：`7f1522e8-aacf-406d-bb90-89f979d9a546`
- 站点：https://pocket-workshop-oepevwxacy6.qoder.zone
