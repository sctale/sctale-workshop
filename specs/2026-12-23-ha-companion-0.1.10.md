# SPEC：ha-companion 升到 v0.1.10

- 日期：2026-12-23
- 触发：HA-APP 发布 v0.1.10（复查收尾 + 合流器修复），同步工坊的 `ha-companion` 条目。

## 改动

- [x] `site-data.js` 的 `ha-companion.release` 更新：version 0.1.10、date 2026-12-23、
      at 2026-12-23T01:04:58Z、size 45.8 MB、download/page 指向 v0.1.10、notes 三条。
- [x] `sync-dist.sh` 重建 dist；`tagline` / `highlights` 核对仍准确（无需改）。

## 验证

- [x] `verify-site.mjs`：数据结构 8 个作品 OK、gh-proxy.com 8/8 可用、dist 同步 OK、
      ha-companion 直链 200；ghfast.top 本机不可达（已知，按规则保留节点、记录后发布）。
- [x] 发布并核对线上 site-data.js 里 ha-companion 为 0.1.10。
