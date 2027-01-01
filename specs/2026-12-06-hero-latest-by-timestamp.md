# SPEC：顶部「最新更新」按精确发布时间取最新

- 日期：2026-12-06
- 问题：顶部卡片只按 `release.date`（日期）比较，同一天发布两个作品时分不出先后。
  实际案例：TapArena 5.3.0（12-06 12:46Z）与 TapLedger 0.12.3（12-06 14:34Z），顶部错误地显示 TapArena。
- 目标：顶部卡片始终展示「最近一次发布」的游戏或 APP，精确到时间；文案改为「最新更新」。

## 改动

- [x] `site-data.js` 每个作品增加 `release.at`（GitHub `publishedAt`，ISO 时间）
- [x] `app.js` 的 `byNewest` 优先比较 `release.at`，缺失时回退 `release.date`
- [x] 顶部徽标 / aria-label：「最新上架」→「最新更新」

## 验收

- [x] 本地顶部显示「一点账本 v0.12.3 · 最新更新」（12-06 14:34Z）
- [x] 板块顺序不受影响：游戏 TapArena 第一；工具 TapLedger 第一（宽卡）
- [x] `verify-site.mjs` 全绿；发布后线上顶部与本地一致

## 验证记录

- 2026-12-06：本地与线上顶部均为「一点账本 v0.12.3 · 最新更新」（publishedAt 14:34Z，晚于 TapArena 5.3.0 的 12:46Z）。
- 板块顺序不变：游戏 TapArena 第一；工具 TapLedger 第一（宽卡）。
- `verify-site.mjs` 全绿（7 条原链 200，两个节点各 7/7）；发布 action `62e6c95f-0f85-49f7-b719-1681c8dfa370`，`published: true`。
- 观察：泡泡港站点数据仍是 v0.7.2，GitHub 已有 v0.9.1（12-05）；本次未改，待对应任务同步。
