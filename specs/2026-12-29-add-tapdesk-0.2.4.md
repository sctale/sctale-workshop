# SPEC：新增作品 TapDesk 远控（v0.2.4）

- 日期：2026-12-29
- 触发：TapDesk 发布 v0.2.4（自适应图标修复 + P1 清理），按「新增作品」流程把这位新成员同步到工坊。

## 改动

- [x] `site-data.js` 新增 `tapdesk`（`tool`）：release 取 GitHub Release 事实
      （版本 0.2.4、`publishedAt` 2026-12-29T12:07:22Z、29.2 MB、`TapDesk-v0.2.4.apk` 直链、release page）。
- [x] `assets/icons/tapdesk.png`：从 `build-custom/tapdesk-icon-1024.png` 用 Pillow 缩到 256×256。
- [x] `index.html`：meta / og description、hero lede、`stat-tools` 5→6、工具板块简介、
      关于「九件作品：四款游戏、五件工具」→「十件作品：四款游戏、六件工具」、noscript 列表加入 TapDesk。
      与同一天另一会话加入的 TapScanner 改动合并后，页面最终为 **七件工具 / 十一件作品**（4 游戏 + 7 工具）。
- [x] `mirrors` 不动（仍两条，按用户要求保留）。

## 验证

- [x] `verify-site.mjs`：`[RESULT] OK`，数据结构 11 个作品、tapdesk 直链 200、
      镜像 gh-proxy.com 11/11、ghproxy.net 11/11、dist 同步。
- [x] 发布（action `e965e2fc-b273-4da0-a1de-96a3c46d3480`，`published: true`，
      `readiness: publication_completed`）：线上 `/` 200、`assets/icons/tapdesk.png` 200、
      `site-data.js` 含 `tapdesk` 与 `TapDesk-v0.2.4.apk`、首页可见「TapDesk 远控」。
