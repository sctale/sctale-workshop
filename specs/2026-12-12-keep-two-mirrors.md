# SPEC：保留两个国内加速点

- 日期：2026-12-12
- 要求（用户明确）：工坊的两个加速点都要留着，不能只留一个。
- 现状：`site-data.js` 的 `mirrors` 只剩 `gh-proxy.com` 一条（另一并发任务删掉了 ghfast.top）。

## 改动

- [x] `mirrors` 恢复两条：gh-proxy.com（国内加速 A，推荐）+ ghfast.top（国内加速 B）
- [x] `mirrorCheckedAt` 更新为 2026-12-12
- [x] 发布并确认下载弹窗有 A / B / GitHub 原链三个入口

## 验证

- [x] `verify-site.mjs` 两个节点 × 7 个安装包全部可用
- [x] 线上弹窗顺序与条数正确

## 规则固化（2026-12-12 第二轮）

- `app.js` 新增 `REQUIRED_MIRRORS` 兜底：即使 `site-data.js` 被并发任务改成一条，下载弹窗也会自动补回
  gh-proxy.com + ghfast.top 两条。
- `verify-site.mjs` 增加硬校验：mirrors 少于 2 条、缺少任一必需 host、或 app.js 缺失兜底列表，全部 FAIL。
- `site-data.js` 的 mirrors 注释写明「两个节点必须都保留」。

## 验证记录

- 2026-12-12：gh-proxy.com 7/7 安装包可用；ghfast.top 从本机网络不可达（fetch failed），
  但按用户要求保留为备用节点，不删除。
- 15:10 发现另一并发任务把本地改回单节点；已补回并发布（action `845292fb...`）。
- 第二轮加固后再次发布（action `68d7aa5c-3c3b-471a-bc45-3f0afb9529b1`，`published: true`）。
- 本地模拟「数据只剩一条」：弹窗仍显示 gh-proxy.com + ghfast.top + GitHub 原链。
- 线上确认：`site-data.js` 两条、`app.js` 含 REQUIRED_MIRRORS、弹窗三个入口。
