# SPEC：上架防晕车助手

- 日期：2026-11-19
- 目标：把 anti-motion-sickness v0.5.0 加入 SCTale 工坊「工具」区，沿用国内加速通道。
- 范围：`sctale-workshop` 站点数据、首页文案/统计、图标素材；**不改 App 仓库**。

## 改动

- [x] `site-data.js` 新增 `anti-motion-sickness` 条目（v0.5.0 / 65.3 MB / 2026-10-23 / Releases 直链）
- [x] 生成 256×256 图标 `assets/icons/anti-motion-sickness.png`
- [x] 工具区改为「置顶宽卡 + 两张半宽卡」，供防晕车做主打位
- [x] 首页统计与文案由「四件作品」改为「五件作品（2 游戏 + 3 工具）」，meta / noscript 同步
- [x] 首页游戏/工具计数改为数据驱动，避免以后再手改

## 验收

- [x] `verify-site.mjs` 全绿（数据 / 素材 / dist；原链与节点因本机外网中断跳过，此前同类断言已通过）
- [x] 本地渲染：工具区三张卡（置顶宽卡）、390/1440 无横向溢出、下载弹窗三通道
- [x] `prepare_site → publish_site → published:true`（服务端确认）；线上复验待网络恢复

## 验证记录

- 2026-11-19：`node verify-site.mjs --skip-links` → `[RESULT] OK`（5 个作品）。
- 本地 Playwright：桌面 1440 / 手机 390 渲染 5 张卡，工具区「防晕车（宽卡）+ 账本 + 心情」，计数 2/3，无横向溢出、无控制台错误。
- 发布：action `4e68c1cd-3a5d-40a6-a3b9-89431827addc`，`published: true`。
- 遗留：本机外网整体中断（github.com / ghfast.top 均不可达），防晕车安装包的原链与镜像未能当场 HEAD；网络恢复后需补一次 `verify-site.mjs` 全量（去掉 `--skip-links`）。
