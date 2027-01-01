# SPEC：新增作品 HA Companion（v0.1.9）

- 日期：2026-12-23
- 触发：HA-APP 发布 v0.1.9，按「改了站点后发布」流程把这位新成员同步到工坊。

## 改动

- [x] `site-data.js` 新增 `ha-companion`（`tool`）：release 取 GitHub Release 事实
      （版本 0.1.9、`publishedAt` 2026-12-22T16:13:09Z、45.8 MB、`HA-APP-v0.1.9.apk` 直链）。
- [x] `assets/icons/ha-companion.png`：从应用 `mipmap-xxxhdpi/ic_launcher.png` 用 ffmpeg 缩放到 256×256。
- [x] `index.html`：meta / og description、hero lede、`stat-tools` 3→4、工具板块简介、
      关于「八件作品：四款游戏、四件工具」、noscript 列表。
- [x] `mirrors` 不动（仍两条）。

## 验证

- [x] `verify-site.mjs`：数据结构 8 个作品 OK、gh-proxy.com 8/8 可用、dist 同步 OK、
      ha-companion 直链 200；**ghfast.top 从本机 fetch failed**（与 2026-12-12 的记录一致，
      节点按用户要求保留，不删）—— 已按既有规则记录后发布。
- [x] 发布（action `635ae37e-8e7f-4e65-9f2b-049df9752386`，`published: true`）：线上 `/` 200，
      `site-data.js` 内有 `ha-companion`，`assets/icons/ha-companion.png` 200（22436 字节）。
