# SPEC：ha-companion 升到 v0.1.11

- 日期：2026-12-23
- 触发：HA-APP 发布 v0.1.11（用户可见的更改日志 / issues / bug report 链接改指本 fork 仓库）。

## 改动

- [x] `site-data.js` 的 `ha-companion.release` 更新：version 0.1.11、date 2026-12-23、
      at 2026-12-23T11:27:01Z、size 45.8 MB、download/page 指向 v0.1.11、notes 两条。

## 验证

- [x] `verify-site.mjs`：8 个作品 OK、gh-proxy.com 8/8 可用、ha-companion 直链 200；
      ghfast.top 本机不可达（已知，保留节点、记录后发布）。
- [x] 发布并核对线上 site-data.js 里 ha-companion 为 0.1.11。
