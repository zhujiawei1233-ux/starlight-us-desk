# 星穹美股投研工作台同步说明

- 本仓库托管「星穹美股投研工作台」在线版：https://zhujiawei1233-ux.github.io/starlight-us-desk/
- 主文件为仓库根目录下的 `index.html`（通过 GitHub Pages 从 `main` 分支自动发布）。
- 严格规则：
  1. **点位体系隔离**：不同博主使用的基准标的（如 A姐使用 SPY/QQQ/个股技术位，其他博主可能使用 SPX/ES/IXIC/NDX）必须严格标注 `system` 与 `benchmark`，严禁跨频道混用点位。
  2. **时间限制管理**：每条观点必须填写 `publishedAt`（发布日）、`validFrom`、`validUntil`（有效期截止日）与 `horizon`（`short` / `medium` / `long`），系统自动根据当前日期标注生效中、临期、已触及或已过期。
  3. **每日美股收盘采集**：每日北京时间 06:00（美股收盘后）同步追加最新交易日的 `SPX`、`SPY`、`IXIC`、`QQQ`、`DJI`、`VIX` 收盘价至 `INITIAL_DATA.marketHistory`，并核对是否触及生效中博主的关键支撑/压力位。
  4. **同步发布**：每次修改 `index.html` 后，必须更新 `INITIAL_DATA.meta.updatedAt`（避免浏览器旧 `localStorage` 缓存覆盖），然后 `git commit && git push origin main`。
