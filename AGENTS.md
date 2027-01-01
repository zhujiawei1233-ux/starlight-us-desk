# 璇玑点位观测台同步说明

- 本仓库托管「璇玑点位观测台」在线版：https://zhujiawei1233-ux.github.io/starlight-us-desk/
- 架构为**零构建双文件**：`index.html`（视图与交互逻辑）+ `data.js`（全量 `window.INITIAL_DATA` 数据，通过 GitHub Pages 从 `main` 分支自动发布）。
- 动态状态快照见仓库根目录 `STATE.md`。
- 严格规则：
  1. **点位体系隔离**：不同博主使用的基准标的（如 A姐使用 SPY/QQQ/个股技术位，其他博主可能使用 SPX/ES/IXIC/NDX）必须严格标注 `system` 与 `benchmark`，严禁跨频道混用点位。
  2. **时间限制管理**：每条观点必须填写 `publishedAt`（发布日）、`validFrom`、`validUntil`（有效期截止日）与 `horizon`（`short` / `medium` / `long`），系统自动根据当前日期标注生效中、临期、已触及或已过期。
  3. **每日美股收盘采集**：每日北京时间 06:00（美股收盘后）同步追加最新交易日的 `SPX`、`SPY`、`IXIC`、`QQQ`、`DJI`、`VIX` 收盘价至 `data.js` 中的 `window.INITIAL_DATA.marketHistory`，并核对是否触及生效中博主的关键支撑/压力位。
  4. **同步发布**：日常观点/收盘数据更新只改 `data.js`（仅 UI/图表逻辑改动才动 `index.html`）；每次更新后必须递增 `window.INITIAL_DATA.meta.updatedAt`（避免浏览器旧 `localStorage` 缓存覆盖），并同步更新 `STATE.md`，然后 `git commit && git push origin main`。
