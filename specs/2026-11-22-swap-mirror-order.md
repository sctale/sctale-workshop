# SPEC：国内加速节点换位

- 日期：2026-11-22
- 目标：把实际更快的 `ghproxy.net` 调为默认推荐（节点 A），`ghfast.top` 降为节点 B。
- 范围：`sctale-workshop/site-data.js` 的 `mirrors` 顺序与实测日期；不动下载逻辑。

## 改动

- [x] mirrors 顺序：ghproxy.net（推荐）→ ghfast.top
- [x] `mirrorCheckedAt` 更新为 2026-11-21
- [x] 重建 dist、自检、发布，线上确认弹窗第一条为 ghproxy.net

## 验证记录

- 2026-11-22：镜像实测出现分歧——本机 ghproxy.net 对 4 个包返回 502 / 超时（TapArena 1MB 实测约 23s），
  ghfast.top 5/5 正常；但用户实际体验 ghproxy.net 更快，按用户判断仍将其置为节点 A。
- 发布 action `da35e71a-f4ab-4334-bcd3-f87f838df73c`，`published: true`；
  线上弹窗顺序已确认：节点 A = ghproxy.net（推荐）→ 节点 B = ghfast.top → GitHub 原链。
- 遗留：下次网络条件合适时复测 ghproxy.net；若持续 502，再与用户确认是否换回。
