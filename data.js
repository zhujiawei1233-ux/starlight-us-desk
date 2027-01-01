// 璇玑点位观测台 · 独立数据源（零构建，GitHub Pages 直出）
// 每日 06:00 BJT GitHub Actions 自动同步 marketHistory / updatedAt / asOfDate / lastMarketDate
window.INITIAL_DATA = {
      meta: {
        updatedAt: "2027-01-02 06:23 BJT",
        asOfDate: "2027-01-02",
        lastMarketDate: "2026-12-31",
        scheduleNote: "每周二至周六 06:00 北京时间（对应美股周一至周五收盘）自动采集"
      },
      bloggers: [
        {
          id: "rhino",
          name: "犀牛哥（Rhino）",
          shortName: "Rhino",
          channel: "美股犀牛 · 每日大盘与期权结构",
          color: "#36c99b",
          weightTier: "core",
          weightBadge: "★ 总权重第1 · 最稳当",
          roleTag: "大盘总阀门",
          system: "SPX 标普500 + 做市商 Gamma 结构（独立体系）",
          style: "三巫日期权名义敞口 + 做市商 Gamma（区别于 CTA）+ 季节性窗口",
          status: "active",
          note: "★ 总体权重第1（最稳当）：以 SPX 指数与做市商 Gamma 为大盘总阀门，与短线及长线频道严格分轨。"
        },
        {
          id: "mao-jie",
          name: "猫姐（XTrader猫姐美股）",
          shortName: "猫姐",
          channel: "XTrader猫姐美股 · 会员复盘",
          color: "#e6b463",
          weightTier: "short-core",
          weightBadge: "★ 总权重第2 · 短线权重最高",
          roleTag: "短线主锚 · 对冲风控",
          system: "QQQ 628.17 / 640 / SPY 706.34 动能线 + 补仓对冲体系",
          style: "极左侧/右侧分界 + 5成仓1成对冲风控 + 常规交易时段定锚",
          status: "active",
          note: "★ 总体权重第2 · 短线权重第1：极左侧补仓与对冲节奏最精准，与 Rhino 总阀门形成「大盘+短线」双核心。"
        },
        {
          id: "alpha-jie",
          name: "A姐（美股Alpha姐）",
          shortName: "A姐",
          channel: "Trade with Alpha · YouTube",
          color: "#5bc0eb",
          weightTier: "standard",
          weightBadge: "中短期选手",
          roleTag: "中短期 · 技术防线",
          system: "SPY / QQQ / 个股技术位（独立点位体系）",
          style: "量价结构 + 缺口回补 + 美联储流动性节奏",
          status: "active",
          note: "⚠️ 适合中短期节奏把控（点位体系独立），严禁与猫姐、Rhino、Jin、Victor 混用。"
        },
        {
          id: "victor",
          name: "Victor（Victor美股投资）",
          shortName: "Victor",
          channel: "Victor美股投资 · Telegram/YouTube",
          color: "#78b7e8",
          weightTier: "long",
          weightBadge: "长线投资",
          roleTag: "长线 · 9序列左侧",
          system: "通道结构9序列 + 双趋势仓位量化 + 五浪时间窗",
          style: "9序列周线/日线计数 + 历史大底概率统计 + 100%仓位定力",
          status: "active",
          note: "⚠️ 定位为长线投资（100%满仓跨越波动），以 9 序列计数与时间窗口为核心，勿直接套用为短线重仓追涨杀跌。"
        },
        {
          id: "jin",
          name: "Jin（Shanghao Jin）",
          shortName: "Jin",
          channel: "Shanghao Jin · 前高盛/买方投资人",
          color: "#ec6d76",
          weightTier: "long",
          weightBadge: "宏观 + 长线",
          roleTag: "宏观 + 长线产业链",
          system: "纯宏观流动性 + 半导体/AI 产业链估值（无技术点位）",
          style: "eSLR/GSIB 流动性周期 + 半导体估值方差 + CTA 仓位扭曲",
          status: "active",
          note: "⚠️ 定位为宏观 + 长线（无技术买卖点位），聚焦流动性周期与产业链估值，严禁与短线技术点位混用。"
        },
        {
          id: "cm",
          name: "CM",
          shortName: "CM",
          channel: "待接入素材",
          color: "#4db8b8",
          weightTier: "standby",
          weightBadge: "待接入",
          roleTag: "待投喂标注",
          system: "独立体系（待投喂标注）",
          style: "等待首份素材接入",
          status: "standby",
          note: "发给助手任意 CM 观点后自动点亮并进入横向对比。"
        }
      ],
      /* Verified historical US market closes (Nov 20 – Dec 15, 2026) */
      marketHistory: [
        { date: "2026-11-20", spx: 6910.39, spxChg: -3.62, spy: 689.81, spyO: 713.56, spyH: 718.29, spyL: 686.75, spyChg: -3.64, spyVol: 151.41, ixic: null, ixicChg: null, qqq: 608.45, qqqChg: -5.67, dji: null, vix: null, note: "阶段性急跌放量低点（SPY 686.75）" },
        { date: "2026-11-23", spx: null, spxChg: null, spy: 722.29, spyO: 724.33, spyH: 727.98, spyL: 713.53, spyChg: 4.71, spyVol: 88.28, ixic: null, ixicChg: null, qqq: 651.03, qqqChg: 7.00, dji: null, vix: null, note: "低位强势反弹" },
        { date: "2026-11-24", spx: null, spxChg: null, spy: 718.78, spyO: 715.15, spyH: 720.93, spyL: 712.14, spyChg: -0.49, spyVol: 64.34, ixic: null, ixicChg: null, qqq: 638.10, qqqChg: -1.99, dji: null, vix: null, note: "高位震荡消化" },
        { date: "2026-11-25", spx: 7183.00, spxChg: -0.28, spy: 716.70, spyO: 703.20, spyH: 718.43, spyL: 695.45, spyChg: -0.29, spyVol: 73.11, ixic: 23586.00, ixicChg: -0.65, qqq: 633.93, qqqChg: -0.65, dji: 50183.00, vix: null, note: "感恩节前探底回升" },
        { date: "2026-11-27", spx: null, spxChg: null, spy: 728.32, spyO: 725.86, spyH: 729.15, spyL: 719.61, spyChg: 1.62, spyVol: 40.44, ixic: null, ixicChg: null, qqq: 650.99, qqqChg: 2.69, dji: null, vix: null, note: "节后缩量修复" },
        { date: "2026-11-30", spx: null, spxChg: null, spy: 732.92, spyO: 731.83, spyH: 735.74, spyL: 728.83, spyChg: 0.63, spyVol: 59.93, ixic: null, ixicChg: null, qqq: 658.15, qqqChg: 1.10, dji: null, vix: null, note: "月末温和走高" },
        { date: "2026-12-01", spx: null, spxChg: null, spy: 739.05, spyO: 735.52, spyH: 740.24, spyL: 733.44, spyChg: 0.84, spyVol: 42.13, ixic: null, ixicChg: null, qqq: 670.01, qqqChg: 1.80, dji: null, vix: null, note: "12月开门红，缩量上行" },
        { date: "2026-12-02", spx: null, spxChg: null, spy: 738.86, spyO: 737.95, spyH: 741.32, spyL: 736.75, spyChg: -0.03, spyVol: 34.49, ixic: null, ixicChg: null, qqq: 666.26, qqqChg: -0.56, dji: null, vix: null, note: "反弹至高点附近缩量滞涨（+7%~8%波段顶部）" },
        { date: "2026-12-03", spx: null, spxChg: null, spy: 739.18, spyO: 733.10, spyH: 740.74, spyL: 732.98, spyChg: 0.04, spyVol: 36.77, ixic: null, ixicChg: null, qqq: 672.16, qqqChg: 0.89, dji: null, vix: null, note: "缩量十字星，上攻乏力" },
        { date: "2026-12-04", spx: 7297.07, spxChg: -1.48, spy: 728.08, spyO: 734.11, spyH: 736.20, spyL: 725.67, spyChg: -1.50, spyVol: 54.08, ixic: 24186.78, ixicChg: -2.50, qqq: 654.41, qqqChg: -2.64, dji: 50760.88, vix: null, note: "放量转弱，AI芯片股承压" },
        { date: "2026-12-07", spx: 7222.54, spxChg: -1.02, spy: 721.14, spyO: 724.86, spyH: 725.64, spyL: 718.92, spyChg: -0.95, spyVol: 40.04, ixic: 23826.00, ixicChg: -1.49, qqq: 644.16, qqqChg: -1.57, dji: null, vix: null, note: "回测 718.3~719.7 双重支撑下沿（低点 718.92）" },
        { date: "2026-12-08", spx: 7257.08, spxChg: 0.48, spy: 724.36, spyO: 722.79, spyH: 725.82, spyL: 719.36, spyChg: 0.45, spyVol: 33.82, ixic: 24026.10, ixicChg: 0.84, qqq: 649.73, qqqChg: 0.86, dji: null, vix: null, note: "FOMC前缩量横盘，勉强守住 719 支撑" },
        { date: "2026-12-09", spx: 7258.07, spxChg: 0.01, spy: 724.75, spyO: 722.22, spyH: 727.64, spyL: 714.55, spyChg: 0.05, spyVol: 46.58, ixic: 24063.38, ixicChg: 0.16, qqq: 653.69, qqqChg: 0.61, dji: 50735.17, vix: 20.73, note: "FOMC加息25bp至4.00%-4.25%且点阵图暗示2027再加两次；SPY低点 714.55" },
        { date: "2026-12-10", spx: 7046.57, spxChg: -2.91, spy: 703.50, spyO: 717.96, spyH: 725.58, spyL: 702.75, spyChg: -2.93, spyVol: 69.84, ixic: 23334.34, ixicChg: -3.03, qqq: 632.60, qqqChg: -3.23, dji: 49148.59, vix: 26.23, note: "11月CPI 3.7% + AI算力中心停工；放量大阴直接跌破 718.3~719.7 防线" },
        { date: "2026-12-11", spx: 7066.17, spxChg: 0.28, spy: 705.29, spyO: 702.84, spyH: 711.43, spyL: 701.79, spyChg: 0.25, spyVol: 61.19, ixic: 23587.96, ixicChg: 1.09, qqq: 640.57, qqqChg: 1.26, dji: 48993.88, vix: 23.25, note: "缩量长上影小阳；最高 711.43 留 3 点空头缺口(711.43~714.55)，A姐判空头回补" },
        { date: "2026-12-14", spx: 6984.58, spxChg: -1.15, spy: 697.43, spyO: 707.55, spyH: 711.64, spyL: 697.33, spyChg: -1.11, spyVol: 51.79, ixic: 23308.75, ixicChg: -1.18, qqq: 631.80, qqqChg: -1.37, dji: 48499.55, vix: 24.61, note: "冲高 711.64 遇缺口压回，标普失守 7000 关口，逼近 690" },
        { date: "2026-12-15", spx: 6893.46, spxChg: -1.30, spy: 688.57, spyO: 701.15, spyH: 701.89, spyL: 688.20, spyChg: -1.27, spyVol: 64.50, ixic: 23106.43, ixicChg: -0.87, qqq: 626.56, qqqChg: -0.83, dji: 47713.51, vix: 25.40, note: "⚡ 触发预警：SPY 跌破 A姐 690 生死线！NVDA 跌 3.59% 至 $119.18 创年内新低，道指回吐全年涨幅" },
        { date: "2026-12-16", spx: 6974.08, spxChg: 1.17, spy: 696.15, spyO: 691.9, spyH: 698.62, spyL: 687.77, spyChg: 1.1, spyVol: 64.12, ixic: 23448.5, ixicChg: 1.48, qqq: 638.94, qqqChg: 1.98, dji: 47916.42, vix: 23.77, note: "06:00 BJT 自动采集 (2026-12-16 收盘)；A姐: SPY 696.15 重返 690 上方；Rhino: SPX 6,974.08 守在 6800 上方；猫姐: QQQ 638.94 低于 640 维持轻对冲；SPY +1.10%" },
        { date: "2026-12-17", spx: 7196.6, spxChg: 3.19, spy: 719.14, spyO: 704.91, spyH: 719.24, spyL: 704.87, spyChg: 3.3, spyVol: 74.58, ixic: 24420.18, ixicChg: 4.14, qqq: 667.39, qqqChg: 4.45, dji: 48973.79, vix: 20.38, note: "06:00 BJT 自动采集 (2026-12-17 收盘)；A姐: SPY 719.14 重返 690 上方；Rhino: SPX 7,196.60 守在 6800 上方；猫姐: QQQ 667.39 收复 640 撤对冲线；SPY +3.30%" },
        { date: "2026-12-18", spx: 7301.33, spxChg: 1.46, spy: 727.39, spyO: 716.97, spyH: 728.45, spyL: 714.7, spyChg: 1.15, spyVol: 99.91, ixic: 24888.18, ixicChg: 1.92, qqq: 677.9, qqqChg: 1.57, dji: 49574.63, vix: 17.39, note: "06:00 BJT 自动采集 (2026-12-18 收盘)；A姐: SPY 727.39 重返 690 上方；Rhino: SPX 7,301.33 守在 6800 上方；猫姐: QQQ 677.90 收复 640 撤对冲线；SPY +1.15%" },
        { date: "2026-12-21", spx: 7349.16, spxChg: 0.66, spy: 731.48, spyO: 731.34, spyH: 733.45, spyL: 728.35, spyChg: 0.56, spyVol: 49.0, ixic: 25017.28, ixicChg: 0.52, qqq: 677.99, qqqChg: 0.01, dji: 49799.83, vix: 17.0, note: "06:00 BJT 自动采集 (2026-12-21 收盘)；A姐: SPY 731.48 重返 690 上方；Rhino: SPX 7,349.16 守在 6800 上方；猫姐: QQQ 677.99 收复 640 撤对冲线；SPY +0.56%" },
        { date: "2026-12-22", spx: 7318.07, spxChg: -0.42, spy: 728.7, spyO: 728.9, spyH: 729.05, spyL: 724.55, spyChg: -0.38, spyVol: 41.29, ixic: 24745.98, ixicChg: -1.08, qqq: 669.19, qqqChg: -1.3, dji: 49781.23, vix: 17.35, note: "06:00 BJT 自动采集 (2026-12-22 收盘)；A姐: SPY 728.70 重返 690 上方；Rhino: SPX 7,318.07 守在 6800 上方；猫姐: QQQ 669.19 收复 640 撤对冲线；SPY -0.38%" },
        { date: "2026-12-23", spx: 7378.44, spxChg: 0.4, spy: 734.44, spyO: 728.51, spyH: 734.81, spyL: 726.95, spyChg: 0.4, spyVol: 33.74, ixic: 25028.96, ixicChg: 0.05, qqq: 677.26, qqqChg: -0.11, dji: 50106.46, vix: 15.68, note: "06:00 BJT 自动采集 (2026-12-23 收盘)；A姐: SPY 734.44 重返 690 上方；Rhino: SPX 7,378.44 守在 6800 上方；猫姐: QQQ 677.26 收复 640 撤对冲线；SPY +0.40%" },
        { date: "2026-12-24", spx: 7430.93, spxChg: 0.71, spy: 740.23, spyO: 736.62, spyH: 740.47, spyL: 736.27, spyChg: 0.79, spyVol: 28.0, ixic: 25187.15, ixicChg: 0.63, qqq: 680.84, qqqChg: 0.53, dji: 50539.15, vix: 14.82, note: "06:00 BJT 自动采集 (2026-12-24 收盘)；A姐: SPY 740.23 重返 690 上方；Rhino: SPX 7,430.93 守在 6800 上方；猫姐: QQQ 680.84 收复 640 撤对冲线；SPY +0.79%" },
        { date: "2026-12-28", spx: 7418.97, spxChg: -0.16, spy: 738.58, spyO: 736.55, spyH: 739.12, spyL: 734.78, spyChg: -0.22, spyVol: 37.38, ixic: 25090.63, ixicChg: -0.38, qqq: 678.67, qqqChg: -0.32, dji: 50481.92, vix: 15.43, note: "06:00 BJT 自动采集 (2026-12-28 收盘)；A姐: SPY 738.58 重返 690 上方；Rhino: SPX 7,418.97 守在 6800 上方；猫姐: QQQ 678.67 收复 640 撤对冲线；SPY -0.22%" },
        { date: "2026-12-29", spx: 7393.4, spxChg: -0.34, spy: 736.27, spyO: 737.67, spyH: 738.67, spyL: 734.55, spyChg: -0.31, spyVol: 32.44, ixic: 24936.33, ixicChg: -0.61, qqq: 674.72, qqqChg: -0.58, dji: 50455.94, vix: 15.55, note: "06:00 BJT 自动采集 (2026-12-29 收盘)；A姐: SPY 736.27 重返 690 上方；Rhino: SPX 7,393.40 守在 6800 上方；猫姐: QQQ 674.72 收复 640 撤对冲线；SPY -0.31%" },
        { date: "2026-12-30", spx: 7331.44, spxChg: -0.84, spy: 729.61, spyO: 736.42, spyH: 736.98, spyL: 726.93, spyChg: -0.9, spyVol: 49.91, ixic: 24729.82, ixicChg: -0.83, qqq: 669.63, qqqChg: -0.75, dji: 49962.51, vix: 16.82, note: "06:00 BJT 自动采集 (2026-12-30 收盘)；A姐: SPY 729.61 重返 690 上方；Rhino: SPX 7,331.44 守在 6800 上方；猫姐: QQQ 669.63 收复 640 撤对冲线；SPY -0.90%" },
        { date: "2026-12-31", spx: 7265.61, spxChg: -0.9, spy: 723.41, spyO: 728.3, spyH: 729.18, spyL: 718.71, spyChg: -0.85, spyVol: 65.46, ixic: 24493.17, ixicChg: -0.96, qqq: 662.52, qqqChg: -1.06, dji: 49520.78, vix: 17.69, note: "06:00 BJT 自动采集 (2026-12-31 收盘)；A姐: SPY 723.41 重返 690 上方；Rhino: SPX 7,265.61 守在 6800 上方；猫姐: QQQ 662.52 收复 640 撤对冲线；SPY -0.85%" }
      ],
      /* Structured Blogger Forecasts with Strict Horizon & Expiry */
      forecasts: [
        {
          id: "fc-alpha-20261213-short",
          bloggerId: "alpha-jie",
          bloggerName: "A姐（美股Alpha姐）",
          system: "SPY 690双底 / 709–713回踩 / VIX 15–16对冲",
          benchmark: "SPY / QQQ",
          horizon: "short",
          horizonLabel: "短期 · 690双底确认，圣诞二腿上看748–750 (12/19–12/31)",
          publishedAt: "2026-12-19",
          validFrom: "2026-12-19",
          validUntil: "2026-12-31",
          sourceUrl: "https://youtu.be/eNnqFtnCdkQ?si=nOf_0vqlls9H5-El",
          sourceLabel: "12/19 周六一周复盘（8分31秒 · 双底确认）",
          stanceScore: 32,
          stanceLabel: "顺应双底 · 小仓右侧或等回踩",
          triggerAlert: "12/18 SPY 放量(99.9M)收 $727.39：上周「补660缺口」剧本落空，SPY 在 690 做标准双底且放量上涨，A姐顺应走势改变短期看空 bias！",
          title: "690 双底确认 + 周四周五放量上涨：改变短期看空 bias，圣诞二腿上看 12 月高点/748–750，回踩 709–713 更佳",
          summary: "上周判断「守不住、补 660 缺口」落空——市场在 SPY 690 做出标准 double bottom 并于周四跳空高开、周五放量阳线。本次上涨与此前「缩量涨、放量跌」不同，结构更夯实，大概率迎来第二腿上涨与圣诞行情（大周期 lower low/lower high 下跌趋势未改）。追多可小仓位右侧或等回踩 709–713；现在无做空信号，做空先缓一缓、等 VIX 回到 15–16 再部署。",
          keyLevels: [
            { label: "SPY 远端突破目标", value: "748~750", num: 749.0, type: "res", status: "先看 12 月初高点(~741)，再看 748–750" },
            { label: "SPY 更好回踩接多区", value: "709~713", num: 711.0, type: "pivot", status: "或等 50% 回撤（但未必回得到）" },
            { label: "SPY 已确认标准双底", value: "690.0", num: 690.0, type: "sup-major", status: "本周精准守住 · 放量上攻" },
            { label: "QQQ / IWM / VIX 指标", value: "QQQ 707~712 · VIX 15~16", num: null, type: "sup-weak", status: "IWM 270~271.9 · VIX 15~16 再部署对冲" }
          ],
          scenarios: [
            {
              id: "A",
              name: "路径 A · 圣诞第二腿上涨 → 突破 12 月高点看 748–750（主剧本）",
              prob: 60,
              tone: "bull",
              trigger: "周四周五放量双底结构延续，VIX 保持 20 以下运行",
              pathDesc: "走第二条腿上涨，先突破 12 月初高点（~741，ASR 口述 540 疑为 7140），强则上看 748–750",
              points: [727.39, 732, 738, 742, 746, 750]
            },
            {
              id: "B",
              name: "路径 B · 温和回踩 709–713 接多区后再起第二腿（更稳买点）",
              prob: 25,
              tone: "amber",
              trigger: "短线获利盘回吐，指数回踩 709–713 区间或 50% 回撤位",
              pathDesc: "A姐认为比直接追多更好的做多位置，企稳后再组织圣诞上攻",
              points: [727.39, 720, 713, 711, 724, 736]
            },
            {
              id: "C",
              name: "路径 C · 大周期压制提前显现 → 等 VIX 15–16 部署明年 1 月对冲",
              prob: 15,
              tone: "bear",
              trigger: "反弹遇阻后未能突破 12 月高点，且 VIX 跌入 15–16 红色箱体",
              pathDesc: "大周期 lower high 结构仍在，待 VIX 降至 15–16 低位再低成本布局空头/对冲应对明年 1 月波动",
              points: [727.39, 722, 715, 709, 702, 696]
            }
          ],
          actionAdvice: "追多可选当前小仓位右侧，更稳是等回踩 709–713 再接；做空先缓一缓（日线逆趋势、无做空信号），等 VIX 回到 15–16 红色箱体再部署对冲。",
          bullets: [
            "<strong>顺应市场修正 bias：</strong>上周补 660 缺口剧本落空后，A姐坦诚「只能顺应走势、改变短期看空 bias」，但强调大周期 lower low / lower high 下跌趋势仍未改变。",
            "<strong>本次上涨性质不同：</strong>周四跳空高开 + 周五放量阳线（99.9M）+ 690 标准双底，彻底区别于此前「缩量上涨、放量下跌」的虚反弹。",
            "<strong>VIX 对冲时机：</strong>VIX 已从高点回落至 17.39（跌破 20 助推上涨），但现买期权仍有 IV 损耗，等回到 <strong>15–16 红色箱体</strong> 才是更佳对冲部署位。"
          ]
        },
        {
          id: "fc-alpha-20261213-medium",
          bloggerId: "alpha-jie",
          bloggerName: "A姐（美股Alpha姐）",
          system: "宏观利率与流动性框架",
          benchmark: "SPX / 美联储政策",
          horizon: "medium",
          horizonLabel: "中期 · 美联储转向窗口 (2026.12–2027 Q1)",
          publishedAt: "2026-12-13",
          validFrom: "2026-12-13",
          validUntil: "2027-03-31",
          sourceUrl: "https://www.youtube.com/watch?v=BSyP0VProjE",
          sourceLabel: "12/13 周日一周复盘 · 宏观章节",
          stanceScore: -55,
          stanceLabel: "偏空防御 · 忌急抄底",
          triggerAlert: null,
          title: "美联储真正转鸽前（或延至明年 1 月甚至 3 月），反弹多为空头掠夺流动性",
          summary: "市场已定价 2027 年再加息 2~3 次；流动性偏紧环境下，大科技与传统板块均难走独立行情，真正大级别的右侧抄底需等美联储货币政策转向。",
          keyLevels: [
            { label: "利率预期定价", value: "2027 再加息 2~3 次", num: null, type: "res", status: "压制估值与流动性" },
            { label: "政策转向时间窗", value: "2027年1月 ~ 3月", num: null, type: "pivot", status: "等待转鸽信号" }
          ],
          scenarios: [
            {
              id: "M1",
              name: "鹰派延续 · 反复震荡筑底",
              prob: 65,
              tone: "bear",
              trigger: "通胀黏性未解、美联储维持鹰派表态至 2027 Q1",
              pathDesc: "反弹均偏短命、易成流动性陷阱，保持轻仓/空仓防御为主"
            },
            {
              id: "M2",
              name: "政策提前转鸽 · 大级抄底开启",
              prob: 35,
              tone: "bull",
              trigger: "美联储于 2027 年 1 月或 3 月明确释放货币转向信号",
              pathDesc: "流动性格局扭转，迎来胜率更高的波段大底布局窗口"
            }
          ],
          actionAdvice: "别急着重仓抄底，保持充足现金与仓位弹性，耐心等待美联储转鸽后的大级别机会。",
          bullets: [
            "<strong>宏观背景：</strong>12/9 FOMC 已加息 25bp 至 4.00%–4.25%，点阵图指向 2027 年继续加息，与 A姐 12/13 观点高度吻合。",
            "<strong>板块共振走弱：</strong>不仅科技股承压，JPMorgan 等传统金融板块亦受流动性制约，难以走出独立行情。",
            "<strong>风险提示：</strong>关于加息次数与转向时点属于主讲人主观判断，需持续跟踪后续 CPI 与 FOMC 纪要核实。"
          ]
        },
        {
          id: "fc-alpha-20261213-long",
          bloggerId: "alpha-jie",
          bloggerName: "A姐（美股Alpha姐）",
          system: "美股长期周期定位",
          benchmark: "美股整体市场",
          horizon: "long",
          horizonLabel: "长期 · 战略底色 (2026–2027+)",
          publishedAt: "2026-12-13",
          validFrom: "2026-12-13",
          validUntil: "2027-12-31",
          sourceUrl: "https://www.youtube.com/watch?v=BSyP0VProjE",
          sourceLabel: "12/13 周日一周复盘 · 操作纪律",
          stanceScore: 35,
          stanceLabel: "战略长牛 · 拒绝做空",
          triggerAlert: null,
          title: "美股本质仍是长牛市场：绝不鼓励做空，用仓位管理熬过紧缩回撤",
          summary: "虽然短中期因美联储紧缩与技术破位偏悲观，但长期维度美股仍是结构性长牛市场，做空赔率差且难执行，核心策略是控仓等待流动性拐点后的大型抄底。",
          keyLevels: [
            { label: "核心原则", value: "不鼓励做空美股", num: null, type: "sup-major", status: "长期纪律" },
            { label: "大周期买点", value: "美联储转鸽 + 深度回撤后", num: null, type: "pivot", status: "战略耐心" }
          ],
          scenarios: [
            {
              id: "L1",
              name: "紧缩消化后重回长牛主升",
              prob: 80,
              tone: "bull",
              trigger: "利率见顶回落、AI盈利兑现与流动性重新宽松",
              pathDesc: "深度回调提供中长线黄金坑，顺应美股长牛做多而非逆势做空"
            }
          ],
          actionAdvice: "把风险控制放在第一位：用空仓/小仓位应对下跌波段，绝不逆长牛结构重仓裸空，留足子弹等转折。",
          bullets: [
            "<strong>短空与长多的区隔：</strong>短中期偏悲观（防跌、控仓），长期坚持长牛定位（不做空、等大底），两层逻辑互不冲突。"
          ]
        },
        {
          id: "fc-rhino-20261214-short",
          bloggerId: "rhino",
          bloggerName: "犀牛哥（Rhino）",
          system: "CTA 7349站上 / 下周攻7466大买 + SPY 753 / QQQ 703",
          benchmark: "SPX / SPY / QQQ / CTA",
          horizon: "short",
          horizonLabel: "短期 · 已站上7349，下周看缩量过7466与SPY 753 (12/24–2027.01初)",
          publishedAt: "2026-12-24",
          validFrom: "2026-12-18",
          validUntil: "2027-01-03",
          sourceUrl: "",
          sourceLabel: "12/24 更新（周三站上 7349 · 下周看 7466 / SPY 753）",
          stanceScore: 25,
          stanceLabel: "站上7349 · 下周攻7466",
          triggerAlert: "12/24 Rhino 最新：周三盘中三次冲 7349 被压回后成功站上（SPX 收 7,378.44），买盘密密麻麻、抛压不大！下周核心看能否缩量推过 7466 触发更大 CTA 买盘（没过前仍随时压回）；SPY 关键看 753、QQQ 看 703 附近（+4%~5%）。",
          title: "周三成功站上 CTA 小触发位 7349：下周看缩量能否推过 7466（大买）与 SPY 753，QQQ 看 703 附近",
          summary: "12/24 更新：周三盘中在 7346–7350 附近三次冲 7349 被压回后成功站上（SPX 收 7,378.44），买盘密密麻麻、抛压不大。下周看点在于圣诞行情能否以缩量把指数推过 7466，触发更大 CTA 买盘（没过 7466 之前仍随时会被压回）。SPY 已站上 200 日均（Rhino 提示不用看），关键看 728–753（突破 753 走新高概率更大）；QQQ 若圣诞行情给力约有 4%–5% 反弹空间看 703 附近；IWM（ASR 作「背办」存疑）仍为震荡，能反弹到 163 就很好、过 180 暂时太遥远。",
          keyLevels: [
            { label: "CTA 大买单触发线（下周关键）", value: "SPX 7466", num: 7466, type: "res", status: "缩量推过才触发更大 CTA 买盘 · 没过前随时压回" },
            { label: "SPY / QQQ 关键参考位", value: "SPY 753 / QQQ ~703", num: null, type: "res", status: "SPY过753新高概率大；QQQ+4%~5%看703" },
            { label: "CTA 小买触发位（已站上）", value: "SPX 7349", num: 7349, type: "sup-major", status: "周三3次冲7346-7350后站上 · 买盘密集" },
            { label: "圣诞前底线 / 情绪底线", value: "SPX 7250 / 7200", num: 7250, type: "sup-weak", status: "守住 7250 就算赢（7200 情绪底）" }
          ],
          scenarios: [
            {
              id: "RA",
              name: "路径 R-A · 站稳 7349 后下周缩量推过 7466 → 触发更大 CTA 买盘（主剧本）",
              prob: 55,
              tone: "bull",
              trigger: "圣诞行情以缩量把标普推过 SPX 7466（对应 SPY 突破 753）",
              pathDesc: "触发更大 CTA 买盘，SPY 过 753 后走新高概率更大，QQQ 有望向 703 附近（+4%~5%）反弹",
              points: [7378.44, 7405, 7430, 7466, 7495, 7515]
            },
            {
              id: "RB",
              name: "路径 R-B · 未过 7466 前随时被压回 → 7349–7450 区间拉锯",
              prob: 30,
              tone: "amber",
              trigger: "圣诞缩量不足以推过 7466，或在 SPY 753 下方遇阻回落",
              pathDesc: "Rhino 提示没过 7466 之前仍随时会被压回，围绕 7349 附近密密麻麻的买盘反复消化",
              points: [7378.44, 7420, 7385, 7350, 7395, 7415]
            },
            {
              id: "RC",
              name: "路径 R-C · 跌破 7349 并回测 7250 / 7200 → 情绪转弱",
              prob: 15,
              tone: "bear",
              trigger: "节后主动买盘依然缺席且失守 7349、下破 7250 底线",
              pathDesc: "若连 SPY 753 都久攻不过且跌回 7250 下方，需防情绪急转直下",
              points: [7378.44, 7335, 7285, 7245, 7210, 7175]
            }
          ],
          actionAdvice: "周三已成功站上 7349 且买盘密集、抛压不大；下周核心盯紧 SPX 7466 与 SPY 753，没过 7466 前仍防随时压回，过 7466 / 753 则看 QQQ 703 附近（+4%–5%）。",
          bullets: [
            "<strong>标普 / CTA（7349 已站上 → 下周看 7466）：</strong>昨天给的触发点 7349（小买，不到 100 亿）与 7466（大买）；周三盘中在 7346–7350 附近三次冲 7349 被压回，随后成功站上，买盘密密麻麻、抛压不大。下周看圣诞行情能否以<strong>缩量</strong>把指数推过 <strong>7466</strong> 触发更大 CTA 买盘（没过之前仍随时会被压回）。",
            "<strong>SPY（关键看 728–753）：</strong>已站上 200 日均（但 Rhino 说这个不用看），关键看 <strong>728–753</strong>；突破 <strong>753</strong> 则走新高概率更大，连这个较简单位置都过不去就更别说上面。",
            "<strong>QQQ（看 703 附近）：</strong>圣诞行情给力的话，约有 <strong>4%–5%</strong> 反弹空间，看 <strong>703</strong> 附近；想一次性突破现在还难。",
            "<strong>IWM（罗素 2000，ASR 作「背办」存疑）：</strong>仍为震荡行情，能反弹到 <strong>163</strong> 就很好，过 <strong>180</strong> 暂时太遥远。"
          ]
        },
        {
          id: "fc-rhino-20261214-medium",
          bloggerId: "rhino",
          bloggerName: "犀牛哥（Rhino）",
          system: "1月利好出尽窗口 + 机构2027目标区间",
          benchmark: "SPX / 2027 目标",
          horizon: "medium",
          horizonLabel: "中期 · 1月第2周利好出尽与2027目标 (12/18–2027.01)",
          publishedAt: "2026-12-18",
          validFrom: "2026-12-18",
          validUntil: "2027-01-31",
          sourceUrl: "",
          sourceLabel: "12/18 盘后复盘 · 时间线与机构2027目标章节",
          stanceScore: 18,
          stanceLabel: "1月第2周防回撤 · 长看7700+",
          triggerAlert: null,
          title: "1 月第 2 周起季节性/养老金/Gamma 利好全出尽 + 1月加息已计价；机构 2027 目标 7700–9000",
          summary: "养老金再平衡、gamma 平仓与圣诞季节性利好将在「1 月第二个星期」起全部出尽，且美联储 1 月加息已近乎完全计价（潜在利空），垃圾债与投资级债亦「该走的都走了」。但拉长看 2027 年，大摩(7700)、高盛(8700) 等机构目标普遍在 7700–9000，相对 7300 几乎一致看涨。",
          keyLevels: [
            { label: "利好全出尽时间窗", value: "2027年1月第2周", num: null, type: "res", status: "养老金+Gamma+圣诞季节性结束" },
            { label: "机构 2027 目标区间", value: "SPX 7700–9000", num: 8200, type: "sup-major", status: "大摩7700 / 另有8200 / 高盛8700" }
          ],
          scenarios: [
            {
              id: "RM1",
              name: "1 月第 2 周前后消化利好出尽与加息落地 → 震荡后向 2027 目标推进",
              prob: 65,
              tone: "bull",
              trigger: "圣诞行情与 1 月初资金消化完毕，市场适应 1 月加息定价",
              pathDesc: "短期被动买盘退潮带来正常回撤后，中线回归机构与期权市场看涨共识（未来一年上涨概率高于下跌）"
            },
            {
              id: "RM2",
              name: "1 月利好真空期叠加密集抛压 → 回踩 7000 下方寻底",
              prob: 35,
              tone: "amber",
              trigger: "宽度恶化未改善且 1 月中旬缺乏新主动买盘承接",
              pathDesc: "考验前期低位平台支撑，待基本面与财报季重新凝聚机构合力"
            }
          ],
          actionAdvice: "1 月第二个星期起谨防季节性与再平衡利好出尽带来的波动；中长线对 2027 年维持温和偏多（期权真金白银亦押注未来一年上涨概率更高）。",
          bullets: [
            "<strong>跨年时间线：</strong>1 月第 2 周后被动支撑全面退出，美联储 1 月加息近乎完全计价；好在信用债（垃圾债创 4 月来最佳单日）已同步修复。"
          ]
        },
        {
          id: "fc-mao-20261214-short",
          bloggerId: "mao-jie",
          bloggerName: "猫姐（XTrader猫姐美股）",
          system: "QQQ 675.49 反转线 / 640牛熊线 + SPY 缠动30分钟区间套回测",
          benchmark: "QQQ / SPY",
          horizon: "short",
          horizonLabel: "短期 · QQQ站稳675.49趋势反转 & SPY 30分钟区间套回测 (12/25–2027.01初)",
          publishedAt: "2026-12-25",
          validFrom: "2026-12-14",
          validUntil: "2027-01-03",
          sourceUrl: "https://www.youtube.com/watch?v=WSPBZTf5FZs",
          sourceLabel: "12/25 更新（反转线 675.49 与缠动指标区间套）",
          stanceScore: 58,
          stanceLabel: "675.49反转 · 盯新买家",
          triggerAlert: "12/25 猫姐最新：QQQ 突破并停留红线 675.49 上方（12/24 收 $680.84）= 趋势反转，640 牛熊分界线不变，但仍属空头回补，必须有新买家进场否则两三天就结束！SPY 周四突破偏下降通道橙黄线上沿（日线刚冒头），下周回测结合 30 分钟图区间套确认（日线3K预警/5K确认）。",
          title: "QQQ 站稳红线 675.49 趋势反转（仍需新买家续命）；SPY 突破橙黄线上沿，下周 30 分钟区间套回测确认",
          summary: "12/25 更新：QQQ 突破上周给的红线 675.49 且一直停留其上 = 趋势反转，下方 640 牛熊分界线不变；但当前仍属空头回补，要延续行情去测试前高、创新高必须有新买家进场，否则两三天、三四天就结束（下周重点监测新买家入场情况）。SPY 缠动买卖点指标周四突破偏下降通道橙黄线上沿、日线刚冒头，下周回测特别重要——结合 30 分钟图做区间套确认（日线三根 K 预警、五根 K 确认），回测不跌破则信号有效（指标以稳健性优先、牺牲前瞻性，口播信号方向存在歧义）。",
          keyLevels: [
            { label: "QQQ 趋势反转红线", value: "QQQ 675.49", num: 675.49, type: "sup-major", status: "突破且一直停留其上 = 趋势反转 (12/24收$680.84)" },
            { label: "下周周五守住 / 回测容忍", value: "QQQ 665 / 660", num: 665, type: "pivot", status: "12/24提：回测660都可以，周五最好665+" },
            { label: "QQQ 牛熊分界线（不变）", value: "QQQ 640.0", num: 640, type: "sup-weak", status: "下方 640 牛熊分界线不变" },
            { label: "SPY 缠动区间套确认", value: "30分钟图 + 日线3K/5K", num: null, type: "pivot", status: "周四突破橙黄线上沿 · 下周回测不跌破则有效" }
          ],
          scenarios: [
            {
              id: "M-A",
              name: "路径 M-A · QQQ 稳在 675.49 上方且新买家进场 + SPY 回测不破确认（主剧本）",
              prob: 55,
              tone: "bull",
              trigger: "下周监测到新买家入场，且 SPY 结合 30 分钟区间套回测不跌破",
              pathDesc: "趋势反转信号全面确认，延续行情去测试前高、创新高",
              points: [680.84, 683, 686, 691, 697, 704]
            },
            {
              id: "M-B",
              name: "路径 M-B · 仍无新买家（纯空头回补）→ 两三天/三四天后回测 660–665",
              prob: 30,
              tone: "amber",
              trigger: "下周新买家依旧缺席，短线空头回补动能耗尽",
              pathDesc: "回测到 QQQ 660–665 区间（最艰难回测已过，周五最好 665 以上）",
              points: [680.84, 684, 676, 667, 663, 669]
            },
            {
              id: "M-C",
              name: "路径 M-C · 回测跌破 675.49 且 SPY 区间套失效 → 下探 640 牛熊分界线",
              prob: 15,
              tone: "bear",
              trigger: "下周回测跌破 660 并失守 SPY 橙黄线上沿",
              pathDesc: "重新回测下方 640 牛熊分界线支撑",
              points: [680.84, 673, 662, 652, 644, 638]
            }
          ],
          actionAdvice: "下周核心盯两件事：① QQQ 能否一直停留在 675.49 上方 + 新买家是否真正入场（否则纯空头回补两三天、三四天就结束）；② SPY 结合 30 分钟图做区间套确认（日线三根 K 预警、五根 K 确认），回测不跌破则信号有效。",
          bullets: [
            "<strong>QQQ 反转线与新买家条件（12/25）：</strong>上周给的<strong>红线 675.49</strong> 突破且一直停留其上 = <strong>趋势反转</strong>；下方 <strong>640 牛熊分界线不变</strong>。但当前仍属<strong>空头回补</strong>，要延续行情去测试前高、创新高，<strong>必须有新买家进场</strong>，否则两三天、三四天就结束（下周重点监测新买家入场情况）。",
            "<strong>SPY 缠动买卖点指标（12/25）：</strong>周四突破偏下降通道的橙黄线上沿，日线刚冒头。下周<strong>回测</strong>特别重要——结合 <strong>30 分钟图</strong>做区间套确认（<strong>日线三根 K 预警、五根 K 确认</strong>），回测不跌破则信号有效；指标以稳健性优先、牺牲前瞻性（口播信号方向存在歧义，见存疑表）。",
            "<strong>下周回测边界（12/24）：</strong>最艰难的回测已经过了，下周回测到 660 都可以，周五最好在 665 以上。",
            "<strong>周四最新多空数据与 AI 板块（12/25）：</strong>总体个股与板块基本在复苏，猫姐直言「个人觉得 AI 板块还有东西可以做（仅供参考）」。周四最新数据：<strong>没有新增空头</strong>（盘面是对冲而非估值高了主动做空市场），<strong>但也没有太多新增多头</strong>（才是行情延续最大问题）；空头纷纷缴械平仓反而转成多头站到买方队伍里。",
            "<strong>关键点位原图存档：</strong>猫姐最新 <strong>SPY / QQQ</strong> TradingView 关键点位原图已原样收入首页下方「猫姐关键点位图」专区（点击可放大）。"
          ]
        },
        {
          id: "fc-mao-20261214-medium",
          bloggerId: "mao-jie",
          bloggerName: "猫姐（XTrader猫姐美股）",
          system: "空头回补 vs 新买家进场 · 新年行情分水岭",
          benchmark: "美股大盘 / 1月新买家",
          horizon: "medium",
          horizonLabel: "中期 · 1月新年行情取决于新买家进场 (2026.12–2027.01)",
          publishedAt: "2026-12-25",
          validFrom: "2026-12-14",
          validUntil: "2027-01-31",
          sourceUrl: "https://www.youtube.com/watch?v=WSPBZTf5FZs",
          sourceLabel: "12/25 更新 · AI板块与周四最新多空数据",
          stanceScore: 30,
          stanceLabel: "无新增空头 · 等新增多头",
          triggerAlert: null,
          title: "周四最新多空数据「无新增空头，也无太多新增多头」：下周及 1 月头一两周重点监测，AI 板块仍有机会",
          summary: "12/25 更新：总体看下来个股与板块基本在复苏，猫姐个人觉得 AI 板块还有东西可以做（仅供参考，尽管负面争议多、有人做空）。周四最新多空数据关键区分：① 没有新增空头——盘面有对冲，但「多仓太重为平衡风险加对冲空头」≠「估值高了主动做空市场」；② 但也没有太多新增多头，这才是行情延续的最大问题。当前仍是空头回补（空头缴械平仓反而转成买方），下周及 1 月头一两周重点盯指标与信号。",
          keyLevels: [
            { label: "核心拐点数据", value: "新买家进场数据", num: null, type: "pivot", status: "决定圣诞行情能否延续至 1 月" },
            { label: "风险警示窗口", value: "圣诞后 ~ 2027年1月", num: null, type: "res", status: "纯空头回补顶多走一周即面临回调" }
          ],
          scenarios: [
            {
              id: "MM1",
              name: "下周数据确认新买家接棒 → 一月走出漂亮新年行情",
              prob: 55,
              tone: "bull",
              trigger: "空头回补退潮后，增量新买家资金按数据确认持续进场",
              pathDesc: "大盘彻底转入右侧结构（出掉保险空头），新年行情顺畅延展至 1 月展望周期"
            },
            {
              id: "MM2",
              name: "缺新买家接力 → 圣诞结束（约一周）后一月再迎回调",
              prob: 45,
              tone: "amber",
              trigger: "空头回补耗尽且新买家数据迟迟未出现",
              pathDesc: "提前止盈部分高波动筹码，保留防御与保险对冲应对 1 月回调（与 Rhino 1月第2周利好出尽呼应）"
            }
          ],
          actionAdvice: "盯紧下周新买家数据，不因两天大涨情绪化追高；对已获利筹码（如特斯拉）可适度左侧落袋一部分，一切以数据为锚。",
          bullets: [
            "<strong>没有新增空头 vs 盘面对冲：</strong>「估值高了主动做空市场」 ≠ 「多仓太重、为平衡风险增加对冲空头仓位」；当前空头纷纷缴械补仓平仓，反而转成多头站到买方队伍里。",
            "<strong>行情延续最大问题：</strong>没有太多<strong>新增多头</strong>，下周及 1 月头一两周将重点盯新买家指标与信号。",
            "<strong>AI 板块态度：</strong>总体个股与板块基本在复苏，猫姐直言「个人觉得 AI 板块还有东西可以做，有可能是我错，仅供参考」。",
            "<strong>与 Rhino 跨年视角高度共振：</strong>Rhino 提示 1 月第 2 周起被动利好出尽，猫姐同步警示若无新增多头，圣诞后 1 月仍需防回调。"
          ]
        },
        {
          id: "fc-mao-20261224-long",
          bloggerId: "mao-jie",
          bloggerName: "猫姐（XTrader猫姐美股）",
          system: "2027 交易环境定调：波段天堂 vs 按年持有艰难",
          benchmark: "美股 2027 全年格局",
          horizon: "long",
          horizonLabel: "长期 · 2027 初步定调：波段好做、长持艰难 (2027全年)",
          publishedAt: "2026-12-24",
          validFrom: "2026-12-24",
          validUntil: "2027-12-31",
          sourceUrl: "",
          sourceLabel: "12/24 2027 初步定调",
          stanceScore: 20,
          stanceLabel: "2027波段天堂 · 慎纯长持",
          triggerAlert: null,
          title: "2027 初步定调：仍是跌宕起伏的一年——波段交易的天堂（比 2026 好做很多），按年持有更艰难（哪来哪去都有可能）",
          summary: "猫姐对 2027 年给出初步定调：2027 年仍将是跌宕起伏的一年，但对不同风格差异极大——从波段交易角度看是「波段交易的天堂」（比 2026 年好做很多）；但若按年死拿持有，则会比 2026 年更艰难，可能持有一年没啥收益，甚至「哪来哪去都有可能」。",
          keyLevels: [
            { label: "波段交易维度", value: "波段天堂", num: null, type: "sup-major", status: "比 2026 年好做很多" },
            { label: "按年持有维度", value: "哪来哪去都有可能", num: null, type: "res", status: "比 26 年更难 · 可能持有一年没啥收益" }
          ],
          scenarios: [
            {
              id: "ML1",
              name: "波段交易视角：跌宕起伏提供充足高低切换空间",
              prob: 70,
              tone: "bull",
              trigger: "维持波段纪律与关键位买卖节奏",
              pathDesc: "大波动带来丰富波段机会，比 2026 年好做很多"
            },
            {
              id: "ML2",
              name: "按年死拿视角：震荡拉锯吞噬时间收益",
              prob: 30,
              tone: "amber",
              trigger: "全年仅买入持有不做波段或风控",
              pathDesc: "按年持有比 26 年更难，可能持有一年没啥收益，「哪来哪去都有可能」"
            }
          ],
          actionAdvice: "2027 年重在波段交易与节奏把控，不宜只靠闭眼躺赢持有，注意「哪来哪去」的大幅拉锯风险。",
          bullets: [
            "<strong>2027 初步定调：</strong>仍是跌宕起伏的一年。",
            "<strong>波段交易的天堂：</strong>从波段交易角度，比 2026 年好做很多。",
            "<strong>按年持有更艰难：</strong>比 26 年更难，可能持有一年没啥收益，「哪来哪去都有可能」。"
          ]
        },
        {
          id: "fc-jin-20261215-medium",
          bloggerId: "jin",
          bloggerName: "Jin（Shanghao Jin）",
          system: "纯宏观流动性 + 半导体估值/CTA仓位（无技术点位）",
          benchmark: "流动性 / 半导体估值 / CTA",
          horizon: "medium",
          horizonLabel: "中期 · Q1 测底与 3 月共振逆转窗 (2026.12–2027.03)",
          publishedAt: "2026-12-15",
          validFrom: "2026-12-15",
          validUntil: "2027-03-31",
          sourceUrl: "https://www.youtube.com/watch?v=9YxxwEJZy_o",
          sourceLabel: "12/15 市场概述 · 全年最后一次更新（33分55秒）",
          stanceScore: 10,
          stanceLabel: "筑底勿过空 · 静待3月逆转",
          triggerAlert: null,
          title: "3 月前后「所有东西都会逆转」：CTA 几近 Max Short + 半导体 9.9~10x 估值，1–3 月测底后有望大逼空",
          summary: "核心变量始终是流动性（GSFCI 每升 100bp 拖累增长约 75bp，点阵图鹰派与 34 个数据中心取消压制融资端）。但 Jin 并不特别看空：半导体估值已跌至 9.9~10 倍、自 10 月偏移 3~4 个方差，已定价 27 年降速与 28 年周期性；1–3 月不停测底，待 3/19 关门/用电政策靴子落地、通胀转好压低加息预期（判断 1 月不大加）、CTA 扭曲见顶与新模型上线，3 月前后有望共振逆转。",
          keyLevels: [
            { label: "半导体估值偏移", value: "9.9~10x (-3~4σ)", num: null, type: "sup-major", status: "严重估值扭曲 · 已定价降速" },
            { label: "量化/CTA 仓位", value: "几近 Max Short", num: null, type: "pivot", status: "1–3月扭曲到顶，难再加空" },
            { label: "政策/关门博弈窗", value: "2027-03-19 前", num: null, type: "res", status: "政府关门风险 + 数据中心用电限制" },
            { label: "共振逆转锚点", value: "2027年3月前后", num: null, type: "sup-major", status: "通胀转好 + Rubin新模型 + 逼空" }
          ],
          scenarios: [
            {
              id: "JM1",
              name: "路径 J-M1 · Q1 反复测底 → 3 月政策/通胀/仓位共振大逼空",
              prob: 65,
              tone: "bull",
              trigger: "1月不大幅加息、3月前通胀数据继续转好、3/19 两党博弈靴子落地且 Rubin 新模型打开新场景",
              pathDesc: "3 月前反复 retest bottom（未必低于当前），CTA 空头回补与政策预期反转叠加引发大幅逼空"
            },
            {
              id: "J-M2",
              name: "路径 J-M2 · 关门与用电限制冲击超预期 → 筑底延后",
              prob: 35,
              tone: "amber",
              trigger: "两党在 3/19 前僵持引发长期关门或严苛数据中心配电限制，叠加上游新云融资继续恶化",
              pathDesc: "压制标普与半导体修复节奏，市场震荡磨底窗口顺延至年中美联储实质转鸽"
            }
          ],
          actionAdvice: "无技术点位买卖指令；反对「像2008年5月」与「新云必定爆雷」的线性恐慌（CRWV 空仓已达 25%~30% 反易被反向逼空），熬过 3 月前测底窗。",
          bullets: [
            "<strong>流动性传导机制：</strong>10 月起流动性收紧已导致约 34 个数据中心项目取消；不仅伤 AI，制造业回流与军工产能因同样需要融资且收益率不如数据中心，缺钱时跌得更惨。",
            "<strong>两个核心反驳：</strong>① <strong>非 2008 年 5 月</strong>——当前行业与资产 top-down 跌幅已远超 08 年 5 月；② <strong>新云爆雷概率低</strong>——Nebius / CoreWeave 空仓高达 25%~30%、恐惧主要来自极小流通盘（10 亿）的 CDS 操纵，12/9 Jane Street 仍大买 CRWV。",
            "<strong>Anthropic 与新场景判断：</strong>模型改善靠高质量数据而非单纯堆规模（OpenAI 6.2→6.3 大用户采用率反而下降 95%）；明年真正重燃行情的是 <strong>software factory / token factory</strong> 新场景。"
          ]
        },
        {
          id: "fc-jin-20261215-long",
          bloggerId: "jin",
          bloggerName: "Jin（Shanghao Jin）",
          system: "AI 部署瓶颈 + 2027/2028 流动性时间表",
          benchmark: "AI 产业链 / GSIB 改革",
          horizon: "long",
          horizonLabel: "长期 · 2027 紧流过渡与 2028 GSIB 放水 (2026.12–2028.03)",
          publishedAt: "2026-12-15",
          validFrom: "2026-12-15",
          validUntil: "2028-03-31",
          sourceUrl: "https://www.youtube.com/watch?v=9YxxwEJZy_o",
          sourceLabel: "12/15 市场概述 · 2027/2028 展望章节",
          stanceScore: 45,
          stanceLabel: "战略看多AI · 熬过27年紧流",
          triggerAlert: null,
          title: "AI 前端需求无虞（10 倍互联网级 adoption），但 27 年难见 26 式大放水；大级别放水看 27H2 降息与 28 年 1 月 GSIB",
          summary: "「流动性好时，模型就是宏观」：AI 依托完备终端与云端部署，adoption 达互联网 10 倍量级；当前真正瓶颈是钱与电（且相互独立）。27 年初流动性仍紧（1 月底短债仅约 100 亿杯水车薪），但今天减少扩产反而造成未来几年半导体更严重的缺产；下一轮制度性大放水锁定 27 年中/末转降息及 28 年 1 月 GSIB / 巴塞尔 3.8.3。",
          keyLevels: [
            { label: "AI 部署核心瓶颈", value: "钱 + 电（各自独立）", num: null, type: "pivot", status: "缺钱缺电或推高未来 Token 价格" },
            { label: "2027 年流动性拐点", value: "27 年中/Q3–Q4 转降息", num: null, type: "sup-weak", status: "远期升息 → 远期降息" },
            { label: "2028 年 1 月 GSIB 释放", value: "5000~7000亿 (激进1.5万亿)", num: null, type: "sup-major", status: "惩罚门槛 0.5→0.1，八大行释放资本" }
          ],
          scenarios: [
            {
              id: "JL1",
              name: "27 年紧流消化后，27H2 降息 + 28 年 GSIB 开启新扩产周期",
              prob: 75,
              tone: "bull",
              trigger: "27 年三/四季度利率曲线转向降息，28 年 1 月八大行（18.5 万亿资产负债表）资本金释放落地",
              pathDesc: "前期因缺钱延后扩产导致半导体中长期更紧缺，前端需求确定性推动产业链迎来新一轮景气主升"
            }
          ],
          actionAdvice: "理解「流动性收紧→减扩产→未来更缺产」的逆向周期；27 年不幻想重现 26 年 Q1 5 万亿式放水，耐心布局具备融资信用护城河与电/算力确定性的核心资产。",
          bullets: [
            "<strong>产业链敏感度排序：</strong>新云（最敏感，受 CDS 冲击）→ ODM / 无晶圆厂如 NVDA（垫资囤货熬着但前端需求在）→ 晶圆代工如台积电（对 27/28 年扩产趋于谨慎）。",
            "<strong>制度性流动性锚：</strong>26 年 Q1 靠 eSLR/GSIB 放出约 5 万亿；28 年 1 月巴塞尔 3.8.3 将 GSIB 惩罚门槛从 0.5 调至 0.1，八大行（8800 亿一类资本）粗略可释放 5000~7000 亿（高盛口径约 1.5 万亿）。"
          ]
        },
        {
          id: "fc-victor-20261215-short",
          bloggerId: "victor",
          bloggerName: "Victor（Victor美股投资）",
          system: "通道结构9序列 + 标普双趋势仓位 + 4h底部结构",
          benchmark: "SPX / 道指 / VTI 支撑压力",
          horizon: "short",
          horizonLabel: "短期 · 12/16 SPX/道指双低9+4h底部结构与100%仓位 (12/16–12/18)",
          publishedAt: "2026-12-16",
          validFrom: "2026-12-15",
          validUntil: "2026-12-18",
          sourceUrl: "https://youtu.be/cCnEnmbko_Y",
          sourceLabel: "12/16 操作建议PDF + 盘后复盘（YouTube/TG）",
          stanceScore: 72,
          stanceLabel: "满仓100% · SPX/道指双低9",
          triggerAlert: "12/16 16:00 SPX 形成 4h 底部结构 + 日线底部背离 + 日线低9；道指同步日线低9 + 4h 底部背离！",
          title: "12/16 SPX 日线底背离+低9+4h底部结构(16点形成)、道指日线低9+4h底背离；100% 实盘长线配置披露",
          summary: "12/16 标普量化模型仍为「短期趋势之下、长期趋势之下」，但 Victor 个人美股仓位维持 100%（重仓 GOOGL 30% / TSLA 15% / CRCL 15% / NVDA 10% / DRAM 10%）。四大指数全面共振：SPX 日线底部背离+日线低9、12/16 16:00 形成 4h 底部结构；道指日线低9+4h 底部背离；并同步披露 MAGS/SOXX/DRAM 分析与三档严格止损纪律。",
          keyLevels: [
            { label: "个人美股仓位（长线配置）", value: "100% 满仓（9标的）", num: null, type: "sup-major", status: "GOOGL 30% · TSLA/CRCL 15% · NVDA/DRAM 10%" },
            { label: "SPX 结构共振（12/16）", value: "日线底背离+低9+4h结构", num: null, type: "pivot", status: "4h底部结构形成于 12/16 16:00" },
            { label: "道指结构共振（12/16）", value: "日线低9 + 4h底部背离", num: null, type: "pivot", status: "与 VTI 支撑 334/330 呼应" },
            { label: "12/16 支撑/压力（Victor口径）", value: "VTI 334,330 / 343,347", num: null, type: "sup-weak", status: "DIA 474,469 / 480,485 · 严格止损5~10%" }
          ],
          scenarios: [
            {
              id: "VA",
              name: "路径 V-A · 日线低9 + 4h 底部结构共振企稳，100% 仓位吃波段/大底",
              prob: 72,
              tone: "bull",
              trigger: "12/16 16:00 4h 底部结构配合 SPX/道指双日线低9有效，守住 VTI 334/330 支撑",
              pathDesc: "确认大底概率进一步上升，MAGS / SOXX / DRAM 及头部科技持仓顺势展开修复（仅在大盘发买进信号时买备选ETF）",
              points: null
            },
            {
              id: "VB",
              name: "路径 V-B · 触发刚性止损纪律，等待下一次规则信号",
              prob: 28,
              tone: "amber",
              trigger: "跌破 VTI 334/330 等关键支撑且个股回撤触及 5%–10%（无杠杆ETF 2%–3% / 杠杆ETF 5%–7%）",
              pathDesc: "执行「不管何时何价必须设止损、不取消止损」第一纪律（除非拿 5 年以上），保证不被市场干掉",
              points: null
            }
          ],
          actionAdvice: "Victor 属长线投资体系：不建议直接照搬个股（应选自己熟悉或头部科技/SPY·DIA·QQQ·IWM），可参考 100% 仓位定力，但任何非 5 年以上持仓必须严守 2%–3%(无杠杆ETF) / 5%–7%(杠杆ETF) / 5%–10%(个股) 止损。",
          bullets: [
            "<strong>12/16 盘后核心信号：</strong>① <strong>SPX</strong> 日线底部背离 + 日线低9 + <strong>4h 底部结构（12/16 16点形成）</strong>；② <strong>道指</strong> 日线低9 + 4h 底部背离；③ 重点跟踪 <strong>MAGS、SOXX、DRAM</strong>。",
            "<strong>12/16 美股 100% 仓位明细（不含A股/港股）：</strong>GOOGL 30% + TSLA 15% + CRCL 15% + DRAM 10% + NVDA 10% + SPCX 5% + CAT 5% + SOXX 5% + QQQM 5%。",
            "<strong>第一纪律与备选 ETF 池：</strong>无买进信号不进备选 ETF（无杠杆 SPY/DIA/QQQ/IWM；3倍 UPRO/UDOW/TQQQ/TNA），且「淘汰我们的不是买卖了什么，而是没有严格的风险管理策略」。"
          ]
        },
        {
          id: "fc-victor-20261214-medium",
          bloggerId: "victor",
          bloggerName: "Victor（Victor美股投资）",
          system: "通道结构9序列 · 1990年以来的历史统计",
          benchmark: "NDX / 纳指100 周线",
          horizon: "medium",
          horizonLabel: "中期 · 纳指100周线低9历史大底统计 (2026.12–2027.01)",
          publishedAt: "2026-12-14",
          validFrom: "2026-12-14",
          validUntil: "2027-01-31",
          sourceUrl: "https://www.youtube.com/watch?v=snC28YjqPAc",
          sourceLabel: "12/14 复盘 · 纳指100周线低9历史统计",
          stanceScore: 72,
          stanceLabel: "周线低9 · 历史胜率76%",
          triggerAlert: null,
          title: "纳指100 周线低9（1990年来第18次）：前17次6次大底、7次波段低点、仅4次失效",
          summary: "Victor 统计 1990 年至今纳斯达克 100 指数周线「低9」共出现 17 次，其中 6 次成为历史大底、7 次成为重要波段低点（合计 13/17 ≈ 76.5% 有效见底），仅 4 次失效；当前正是第 18 次，叠加标普本周周线低9，中线左侧置信度极高。",
          keyLevels: [
            { label: "纳指100 周线低9", value: "1990年来第18次", num: null, type: "sup-major", status: "前17次：6大底 + 7波段底 + 4失效" },
            { label: "标普500 周线同步", value: "本周周线低9", num: null, type: "pivot", status: "双指数周线低9共振" }
          ],
          scenarios: [
            {
              id: "VM1",
              name: "历史大概率剧本 · 形成大底或重要波段低点",
              prob: 76,
              tone: "bull",
              trigger: "纳指100 周线低9（第18次）复刻前 17 次中 13 次的有效见底规律",
              pathDesc: "本周至元旦前后确立中期底部区域，100% 仓位顺应周线级反转展开波段或大级别修复"
            },
            {
              id: "VM2",
              name: "历史小概率失效剧本 · 复刻4次失效样本",
              prob: 24,
              tone: "bear",
              trigger: "宏观突发冲击导致周线低9失效（如历史 4/17 失效情景）",
              pathDesc: "趋势继续向下延展，需等待周线级别进一步钝化或更深底部背离"
            }
          ],
          actionAdvice: "基于 1990 年以来 76.5%（13/17）的历史统计胜率，维持 100% 个人仓位应对周线级左侧大底窗口。",
          bullets: [
            "<strong>历史样本拆解（1990–2026）：</strong>17 次纳指 100 周线低9中，6 次大底（35.3%）、7 次波段低点（41.2%）、4 次失效（23.5%），本次为第 18 次。"
          ]
        }
      ],
      indexDivergence: [
        {
          name: "QQQ / 纳指 100",
          status: "结构最强 · 头肩底目标 707–712",
          tone: "bull",
          latest: "12/18 收 $677.90 (+1.57%) · IXIC 24,888.18",
          detail: "A姐 12/19 指出 QQQ 结构比标普更强，未跌破 11 月底低点并形成头肩底，继续看多，下一目标 707–712 箱体；猫姐亦确认站上 675.49。"
        },
        {
          name: "道琼斯工业指数 (DJI)",
          status: "形成双底 · 同步修复",
          tone: "amber",
          latest: "12/18 收 49,574.63 · 4h底背离+低9",
          detail: "A姐 12/19 确认道指已走出双底形态；Victor 12/16 亦观测到道指日线低9 + 4h底部背离。"
        },
        {
          name: "罗素 2000 (IWM)",
          status: "双底形成 · 先看 270–271.9",
          tone: "amber",
          latest: "A姐 12/19：双底结构同步形成",
          detail: "A姐 12/19 指出 IWM 同样走出双底形态，先看 270–271.9 大支撑，站上去后再往下一步看。"
        }
      ],
      stocks: [
        {
          ticker: "NVDA",
          name: "英伟达",
          blogger: "A姐",
          bloggers: ["A姐", "Jin", "Victor"],
          risk: "A姐破20日线看152→165",
          tone: "bull",
          liveNote: "A姐 12/19：顺利突破 20 日均线，中短线看多 → 下一目标 152 → 165",
          summary: "A姐 12/19 最新观点转为中短线看多（20 日均线已突破，先看 152，突破再看 165）；呼应 Victor 周线低 10 + 日线底背离及 Jin 前端需求无虞。",
          maoNote: "多方共振：A姐(破20日线看152→165) · Victor(周线低10+仓位10%) · Jin(9.9~10x估值)。",
          levels: "A姐：152 → 165 · 20日线已破"
        },
        {
          ticker: "TSLA",
          name: "特斯拉",
          blogger: "A姐",
          bloggers: ["A姐", "猫姐"],
          risk: "A姐守345看404~409 · 猫姐减仓",
          tone: "amber",
          liveNote: "A姐 12/19：守住 345 看箱体 404–409 逐批止盈（破 345 回 270）",
          summary: "A姐 12/19 明确箱体通道守住 345 才成立，箱体下沿接的可在 404–409 目标位逐批减仓止盈；猫姐 12/18 亦在趋势线小幅左侧落袋周三抄底筹码。",
          ladder: [
            { label: "A姐箱体止盈目标", val: "404~409", pct: 92, color: "var(--bull)" },
            { label: "A姐必守分水岭", val: "345", pct: 62, color: "var(--amber)" },
            { label: "破345下方大支撑", val: "270", pct: 30, color: "var(--bear)" }
          ]
        },
        {
          ticker: "GOOGL",
          name: "谷歌",
          blogger: "A姐",
          bloggers: ["A姐", "猫姐", "Rhino"],
          risk: "猫姐250/248买点 · Rhino看325",
          tone: "amber",
          liveNote: "猫姐 12/18：横盘做中枢，不跌破 250/248 区间可中线持有（箱体下沿买点）",
          summary: "A姐 12/13 警示 265.5；猫姐 12/18 最新明确不跌破 250/248 可中线持有（多重技术线重合买点，大科技不用太恐慌）；Rhino 12/18 看压制最强、能否回 325。",
          maoNote: "Rhino 12/18：上方前低 308/298；Victor 12/16 账户第一重仓(30%)。",
          levels: "猫姐中线: 250/248 · Rhino: 308/325"
        },
        {
          ticker: "MSFT",
          name: "微软",
          blogger: "A姐",
          bloggers: ["A姐", "Rhino"],
          risk: "Rhino:近3日启明星 · A姐:空头排列",
          tone: "amber",
          liveNote: "Rhino 12/18：近三个交易日呈明显看涨组合「启明星」，继续走强",
          summary: "A姐 12/13 认为处下降通道未改；Rhino 12/18 最新观察近三日已走出明显看涨组合形态（启明星），短线延续修复（形态描述待核原片）。",
          levels: "Rhino: 启明星看涨 · A姐: 下降趋势"
        },
        {
          ticker: "META",
          name: "Meta",
          blogger: "A姐",
          dualBlogger: "猫姐",
          risk: "相对较强 · 已抵压力位",
          tone: "amber",
          liveNote: "A姐：去年11月以来大箱体震荡，现接近 688 上沿压力",
          summary: "成分股中走势相对最强，适合大箱体高抛低吸。按三等分法：688 以上为空头/止盈区，585 以下才是 Buy Zone，当前已到上方压力区不宜追高。",
          maoNote: "猫姐 12/14 补充视角：日K上影属于短线过度拉升后的正常回踩，需结合 30 分钟/分钟级微观走势区分性质。",
          threeZone: { buy: "< 585 买区", mid: "585 ~ 688 震荡区", sell: "> 688 止盈/空区" }
        },
        {
          ticker: "AMZN",
          name: "亚马逊",
          blogger: "A姐",
          risk: "年线支撑考验",
          tone: "amber",
          liveNote: "回踩年线附近，若跌破将打开下行空间",
          summary: "目前处在年线关键支撑位附近，需紧盯能否守住，一旦跌破仍有进一步下行空间。",
          levels: "A姐关键防守：年线"
        },
        {
          ticker: "JPM / 传统",
          name: "摩根大通与传统板块",
          blogger: "A姐",
          risk: "流动性压制 · 走势偏弱",
          tone: "bear",
          liveNote: "12/14 JPM 跌 2.9%，12/15 金融股继续领跌道指",
          summary: "受美联储紧缩与市场整体流动性恶化拖累，金融与传统板块很难走出独立行情。",
          levels: "A姐：随大盘流动性共振"
        },
        {
          ticker: "MU",
          name: "美光科技",
          blogger: "猫姐",
          risk: "连续三买点 · 800牛熊分界",
          tone: "amber",
          liveNote: "猫姐 12/18：财报不佳但拉回不少，800 为牛熊线，破 1000 需强新增资金否则磨",
          summary: "连续三个买点、800 为牛熊/动能分界线（守住即恢复）；但套牢盘与关注度过高，必须强有力新增资金才能快速破 1000，否则可能磨一段时间（作者不喜欢磨，不宜追）。",
          ladder: [
            { label: "强新增资金突破", val: "1000+", pct: 95, color: "var(--bull)" },
            { label: "牛熊/动能分界线", val: "800", pct: 68, color: "var(--cyan)" },
            { label: "下方预警边界", val: "695~700", pct: 40, color: "var(--amber)" }
          ]
        },
        {
          ticker: "COHR",
          name: "Coherent",
          blogger: "猫姐",
          risk: "强势近突破 · 冲 300~320",
          tone: "bull",
          liveNote: "猫姐 12/18：300 以上图形质变测前高；300–320 关键区，动能底线 256",
          summary: "缓和三天后若站上 300 则图形质变去测前高；300–320 为关键压力区（突破不上会回测），下方短线动能底线 256（跌破则失短线动能）。",
          ladder: [
            { label: "质变关键突破区", val: "300~320", pct: 90, color: "var(--bull)" },
            { label: "短线动能底线", val: "256", pct: 52, color: "var(--amber)" }
          ]
        },
        {
          ticker: "SOXL",
          name: "三倍半导体 ETF",
          blogger: "猫姐",
          risk: "下周第一风向标 · 破30必减",
          tone: "amber",
          liveNote: "猫姐 12/18：下周放第一指标！跌破 30 一定要减(不管有无半导体)",
          summary: "虽有三倍杠杆扭曲，但本次成为市场资金散户风向标：守住 30 底部趋势明确，跌破 30 会去十几元且必须减仓；严格右侧确认线看 52.29。",
          ladder: [
            { label: "严格右侧确认线", val: "52.29", pct: 86, color: "var(--bull)" },
            { label: "必减生命线(破去十几)", val: "30.0", pct: 40, color: "var(--bear)" }
          ]
        },
        {
          ticker: "费半 ETF",
          name: "半导体可交易 ETF",
          blogger: "猫姐",
          risk: "二次探底 · 考验 130",
          tone: "amber",
          liveNote: "猫姐：12/14 未守 130（129.88 可容忍），忽略盘后看次日拉回",
          summary: "正处于二次探底结构，最好守住 130（129.8793 亦在容忍内）；重申不看盘后拉升噪音，以常规交易时段拉回为准。",
          levels: "猫姐防守：130 (容忍 129.88)"
        },
        {
          ticker: "BE",
          name: "Bloom Energy",
          blogger: "猫姐",
          risk: "突破下降趋势线 · 165分界",
          tone: "bull",
          liveNote: "猫姐：本轮回撤较强，但已突破下降趋势线",
          summary: "市场对下一步能源预期偏弱导致回撤较猛，但图形已突破下降趋势线，165 是多空强弱核心分界线。",
          levels: "猫姐分界线：165"
        },
        {
          ticker: "MRNA",
          name: "Moderna",
          blogger: "猫姐",
          risk: "次日+20% · 202短线动能线",
          tone: "bull",
          liveNote: "猫姐 12/18：Q4重要个股次日涨约20%，200/202以上周线强势",
          summary: "175 XLV 倒手联动次日大涨约 20%，200/202 以上周线强势且可作科技板块对冲；跌破 202 注意短线动能衰减。",
          ladder: [
            { label: "周线强势/动能线", val: "200~202+", pct: 76, color: "var(--bull)" },
            { label: "深水大买点", val: "< 200", pct: 35, color: "var(--cyan)" }
          ]
        },
        {
          ticker: "XLP / SLV",
          name: "必需消费防御 ETF & 白银",
          blogger: "猫姐",
          risk: "组合防御定锚 · 等补缺口",
          tone: "bull",
          liveNote: "猫姐：XLP 12/14 仅微跌 0.26%，科技回调时极佳定锚",
          summary: "XLP 持续慢涨在科技板块承压时扮演账户定锚角色，前期已小规模减仓，暂未补仓，与 SLV 同样耐心等待缺口补齐机会。",
          levels: "猫姐策略：等全部补齐缺口再加"
        },
        {
          ticker: "XLV",
          name: "医疗保健防御 ETF",
          blogger: "猫姐",
          risk: "倒手成功 · 175接回",
          tone: "bull",
          liveNote: "猫姐 12/18：11/16 180–190 止盈后，本周 175 附近成功倒手接回",
          summary: "11/16 于 180–190 附近止盈一部分，11/18 曾提示 174.4 买点，本周到 175 附近顺利把出掉的仓位倒手进场（留有余地）。",
          levels: "猫姐倒手：180–190出 → 175接回"
        },
        {
          ticker: "INTC",
          name: "英特尔（Intel）",
          blogger: "猫姐",
          risk: "底部确认 · 破65上看80",
          tone: "bull",
          liveNote: "猫姐 12/18：45 附近底部已确认、不存在左侧问题",
          summary: "横盘整理、底部 45 附近已确认，不存在左侧风险；突破 65 往上走，80 附近有小阻力但不大。",
          ladder: [
            { label: "小阻力目标区", val: "80", pct: 88, color: "var(--bull)" },
            { label: "上行突破位", val: "65", pct: 62, color: "var(--cyan)" },
            { label: "已确认底部", val: "45", pct: 32, color: "var(--amber)" }
          ]
        },
        {
          ticker: "BTC",
          name: "比特币（Bitcoin）",
          blogger: "猫姐",
          bloggers: ["猫姐", "A姐"],
          risk: "A姐4.2万双底看5.5万 · 猫姐警三卖点",
          tone: "amber",
          liveNote: "A姐 12/19：42,000 双底破 49,000 看 55k–57k | 猫姐 12/18：三卖点守 4 万",
          summary: "罕见分歧对照：A姐看 42,000 双底后上攻，突破 10 日线 49,000 下看 55,000–57,000 大压力；猫姐则警示罕见连续三卖点、4 万是绝对底线不可破（周末守 44.9 音可期突破）。",
          ladder: [
            { label: "A姐大压力目标", val: "55k~57k", pct: 90, color: "var(--bull)" },
            { label: "A姐10日均线突破", val: "49,000", pct: 65, color: "var(--cyan)" },
            { label: "双底/生死底线", val: "40k~42k", pct: 35, color: "var(--bear)" }
          ]
        },
        {
          ticker: "AVGO / SPCX / ANT",
          name: "博通 & Anthropic（强势持有）",
          blogger: "猫姐",
          bloggers: ["猫姐", "Rhino"],
          risk: "ANT破例看30mK · 严格线136",
          tone: "bull",
          liveNote: "猫姐 12/18：Anthropic 破上升通道极强，此前 83 现严格标准提至 136",
          summary: "Anthropic（11/19 上市约 260 根 30 分钟 K 线）罕见破例分析，直接突破上升通道、机构关注极多（83→136 不破皆极强）；Rhino 12/18 看 AVGO 波段 416/419/465。",
          levels: "ANT严格线: 136 · AVGO波段: 416/419/465"
        },
        {
          ticker: "CRWV / NBIS",
          name: "CoreWeave & Nebius（新云）",
          blogger: "Jin",
          risk: "CDS恐慌 · 25%~30%高空仓",
          tone: "amber",
          liveNote: "Jin：12/9 Jane Street 约 40 元买 30 亿 CRWV，爆雷概率低",
          summary: "新云对 CDS 与融资最敏感，但 CRWV 无抵押债流通仅 10 亿（17%利率/折价一半）极易被操纵放大恐惧；空仓已达 25%~30%，反而容易触发反向逼空。",
          levels: "Jin：纯宏观/筹码观察（无买点）"
        },
        {
          ticker: "TSM / 半导体",
          name: "台积电与半导体板块",
          blogger: "Jin",
          bloggers: ["Jin", "Rhino"],
          risk: "Rhino重仓观望 · 空仓可买",
          tone: "bull",
          liveNote: "Rhino 12/18：已重仓等放量突破趋势线，空仓/轻仓当前价极好可买",
          summary: "Jin 12/15 看半导体估值 9.9~10x；Rhino 12/18 指出三巫日成交低迷属横盘无效走势不急追，但空仓/轻仓者当前价格非常好（下周若被卖下来还能再测一次）。",
          levels: "Rhino: 空仓可买 · 重仓等放量突破"
        },
        {
          ticker: "SOXX",
          name: "费城半导体 ETF",
          blogger: "Victor",
          risk: "横盘5日强于道指 · 跌无可跌",
          tone: "bull",
          liveNote: "Victor 12/14 & 12/16：SOXX 横盘抗跌且 12/16 重点分析，账户占 5%",
          summary: "在道指连续走弱背景下，SOXX 连续横向抗跌，Victor 研判「希望是跌无可跌」，并列为 12/16 盘后重点追踪标的。",
          levels: "Victor：横盘抗跌 · 仓位 5%"
        },
        {
          ticker: "ISRG",
          name: "直觉外科（Intuitive Surgical）",
          blogger: "Rhino",
          risk: "慢慢盘底 · 估值位置偏高",
          tone: "amber",
          liveNote: "Rhino 12/18：慢慢在盘底，但估值太高、位置太高，已有仓位不急",
          summary: "虽然图形处于慢慢盘底阶段，但估值与位置均偏高，Rhino 建议已有仓位就不急、不过分抢加（已由用户确认原稿「sRG」实为 ISRG）。",
          levels: "Rhino: 已有仓位不急 · 不抢加"
        },
        {
          ticker: "NFLX",
          name: "奈飞（长线加仓计划）",
          blogger: "Rhino",
          risk: "仓位已加完 · 过65.5加速",
          tone: "bull",
          liveNote: "Rhino 12/18：下周突破后看慢涨，过 65.5 显著加速，长线目标 90+",
          summary: "Rhino 长线看好并已加完仓位（会员帖披露过加仓计划），突破后看缓步推升，站上 65.5 后有望显著加速，长线目标看 90 以上。",
          levels: "Rhino长线：过65.5加速 → 目标90+"
        },
        {
          ticker: "TRV",
          name: "旅行者保险",
          blogger: "Rhino",
          risk: "非激进 · 358~383大分水岭",
          tone: "amber",
          liveNote: "Rhino 12/18：若大盘从 7300–7500 回撤，在 358–383 一线考虑加仓",
          summary: "视市场动态而定，不激进追高；若标普在 7300–7500 附近遇阻回撤，重点观察 358–383 大分水岭一线的加仓机会。",
          levels: "Rhino加仓窗：358–383（未定）"
        },
        {
          ticker: "VTI / 道指",
          name: "全美股市 ETF & 道指结构",
          blogger: "Victor",
          risk: "五浪下跌 · 12/16–17 变盘窗",
          tone: "amber",
          liveNote: "Victor 12/15：VTI 道指五浪下跌，12/16–17 或又是何时见何价的日子",
          summary: "与 A姐「道指下跌中继」不同，Victor 从波浪与时间周期判定 VTI 道指正走五浪下跌尾声，12/16–17 迎「何时见何价」时间变盘窗口。",
          levels: "Victor：五浪下跌 · 12/16–17"
        }
      ],
      macroEvents: [
        { date: "2026-12-09", label: "FOMC加息", tone: "bear" },
        { date: "2026-12-18", label: "MU财报/三巫日", tone: "amber" },
        { date: "2026-12-31", label: "税损出清/圣诞", tone: "cyan" },
        { date: "2027-01-27", label: "1月FOMC/猫姐展望", tone: "cyan" },
        { date: "2027-03-17", label: "3月转向窗口", tone: "bull" }
      ],
      asrChecklist: [
        { source: "A姐 12/13", raw: "美股阿凡茄", action: "已修 → 美股Alpha姐", note: "主讲人频道名校正" },
        { source: "A姐 12/13", raw: "七百一八点三 / 七百一九点七 / 七百二八", action: "已修 → 718.3 / 719.7 / 728", note: "上周关键箱体支撑与压力" },
        { source: "A姐 12/13", raw: "刀众测IWM", action: "已按语义修 → 道指、IWM", note: "建议核对原片" },
        { source: "A姐 12/13", raw: "QQ也仅仅是 / QQQ啊QQQ也是", action: "已修 → QQQ", note: "纳指100 ETF" },
        { source: "A姐 12/13", raw: "转割 / 连续称的 / 其他两个估值", action: "已修 → 转鸽 / 连续测试的 / 其他两个股指", note: "语义纠偏" },
        { source: "A姐 12/13", raw: "breakevenpoint", action: "已修 → breakeven point", note: "保本位" },
        { source: "A姐 12/13", raw: "711.43 / 714.55 / 3 个点空头缺口", action: "保留（已与实盘核对一致！）", note: "实盘数据确认：12/9低点714.55，12/11高点711.43" },
        { source: "A姐 12/13", raw: "690 / 678~673 / 660 / 670 / 6.3% / 15%", action: "保留", note: "下周关键点位与缺口，交易前对照原图核实" },
        { source: "A姐 12/13", raw: "345~346 / 270~282 / 213~230 / 265.5 / 688 / 585", action: "保留", note: "特斯拉/谷歌/Meta个股技术位，请核原片" },
        { source: "A姐 12/13", raw: "7%~8% / 加息两到三次 / 明年 1 月甚至 3 月", action: "保留", note: "主讲人观点与口述数字，未独立核实" },
        { source: "A姐 12/13", raw: "「12345 第五次」", action: "保留", note: "特斯拉 345~346 测试次数，口述原样" },
        { source: "猫姐 12/14", raw: "六四零 / 七零六点三四", action: "已修 → QQQ 640 / SPY 706.34", note: "已与 12/11–12/14 QQQ/SPY 实盘量级交叉核对，下单前请核原片" },
        { source: "猫姐 12/14", raw: "六百九十五到七百 / 八百 / 五十二点二九", action: "已修 → 695~700 / 800 / 52.29", note: "MU 与三倍半导体(SOXL)点位，请核原片" },
        { source: "猫姐 12/14", raw: "二百五 / 二百四十五二百四十八 / 一百六十五", action: "已修 → 250 / 245~248 / 165", note: "COHR 与 BE 点位，请核原片" },
        { source: "猫姐 12/14", raw: "一百三十 / 一百二十九点八七九三 / 二百二 / 二百一", action: "已修 → 130 / 129.8793 / 220 / 210", note: "费半 ETF 与 MRNA 点位，请核原片" },
        { source: "猫姐 12/14", raw: "百分之零点二六 / 七千八", action: "已修 → 0.26% / 7800", note: "XLP 跌幅与 2026 历史目标价（原文记 SPY 7800，疑指 SPX 7800）" },
        { source: "猫姐 12/14", raw: "spy / mu / avgo / cohr / vix / vxx / sqqq / iv", action: "已修 → 大写规范 Ticker", note: "证券与指数代码统一" },
        { source: "猫姐 12/14", raw: "spacex / anthropic / mrna / xlp / slv", action: "已按语义修 → SPCX / ANT / MRNA / XLP / SLV", note: "部分代码写法请核原片" },
        { source: "猫姐 12/14", raw: "self还没结束 / 下策 / 税减 / 基突 / 回影", action: "已修 → sell off 还没结束 / 下测 / 税损 / 急突 / 回踩", note: "ASR 语音纠偏" },
        { source: "猫姐 12/14", raw: "BEBE / 贝贝", action: "已修 → BE", note: "标的简称纠偏" },
        { source: "猫姐 12/14", raw: "两百五十块钱 / 一百九 / 四百 / 老板炒掉", action: "保留", note: "特斯拉拆股前旧事口述原样，请核原片" },
        { source: "猫姐 12/14", raw: "「一天猫一天狗」「请君入瓮」「避雷针」「克己复礼」", action: "保留", note: "猫姐原汁原味口语比喻" },
        { source: "猫姐 12/14", raw: "四成 / 两成半 / 一两成 / 低于20% / 低于30%", action: "保留", note: "仓位分档与洗售/税收口述比例，请核原片" },
        { source: "Jin 12/15", raw: "eSLR / GSIB「5万亿」、GSFCI「升100bp拖累75bp」", action: "保留", note: "口述流动性数字与高盛模型系数，未外部核实" },
        { source: "Jin 12/15", raw: "点阵图「加2~3次」、市场定价「100bp」、1月不大加", action: "保留", note: "主讲人对 FOMC 路径判断，以实际纪要为准" },
        { source: "Jin 12/15", raw: "34个数据中心取消、八大行8800亿/18.5万亿、23~33bp/约300亿", action: "保留", note: "GSIB 巴塞尔 3.8.3 测算口径复杂，请核原片" },
        { source: "Jin 12/15", raw: "5000~7000亿 / 1.5万亿、1月底短债100亿", action: "保留", note: "2028年1月流动性释放与短期回购口述测算" },
        { source: "Jin 12/15", raw: "半导体「9.9~10倍」、估值偏移「3~4个方差」", action: "保留", note: "口述估值与量化方差指标" },
        { source: "Jin 12/15", raw: "3月19日政府关门、数据中心用电限制", action: "保留", note: "两党政策博弈推演，主讲人观点" },
        { source: "Jin 12/15", raw: "CTA「max short」、CRWV空仓25%~30%、无抵押债17%/10亿/500点、Jane Street 40元买30亿", action: "保留", note: "口述筹码、债市与机构买盘数字" },
        { source: "Jin 12/15", raw: "6.1/6.2/6.3、Claude 5.5、采用率降95%、瓦鲁本→Rubin", action: "按语义修正", note: "模型版本号、Rubin 与采用率系 ASR 转写，请核原片" },
        { source: "Jin 12/15", raw: "「butcher」「software/token factory」「Nebius/CoreWeave」", action: "保留/按语义修正", note: "专名与比喻含义以原片为准" },
        { source: "Rhino 12/16", raw: "QQQ 今日最低约687 / 昨日最低约688 / 703（约七八点空间）", action: "保留原文并标实盘对照", note: "12/15 SPY低688.20、12/16 SPY低687.77、12/16 SPY收696.15（距703约7点），笔记疑将SPY低点误写于QQQ栏" },
        { source: "Rhino 12/16", raw: "标普/SPY 728 / 728–753；QQQ 642–665 / 703–728", action: "保留原文", note: "642–665对应QQQ上方压力（12/16收638.94）；728/753对应SPY（或SPX 7280/7530缩写）目标，请核原片" },
        { source: "猫姐 12/16", raw: "QQQ 最低 627.83 vs 关键点位 628.17「仅差 0.17」；XLV 187–19x / 174.4 / 175", action: "保留原文并标实盘差值", note: "628.17-627.83 实际差 0.34 点（原文记仅差 0.17/不到 0.2 点），XLV 12/16 于 175 附近进 60%~70%" },
        { source: "Victor 12/16", raw: "今日支撑压力表：纳指100 253,249 / 261,265；罗素2000 253,249 / 261,265", action: "保留原文并标口径隔离", note: "该组数值与常规 QQQ($638.94) 口径不同且两行完全一致，疑为特定ETF口径或表格复用，切勿直接按此价位挂单 QQQ" },
        { source: "Rhino 12/17", raw: "QQQ 需过前高附近的 7208 才能看更高", action: "保留原文", note: "12/17 QQQ 实盘收 $667.39（精准抵 667），7208 疑为 720.8 少小数点或跨指数笔误，请核原片" },
        { source: "Rhino 12/18", raw: "摩根大通统计：6个月跌日45.5% / 夏普-1.24 / 涨+0.76% vs 跌-0.7%", action: "保留（标注存疑）", note: "引用机构统计数字与夏普比率，请对照原图核实口径" },
        { source: "Rhino 12/18", raw: "机构2027目标 7700–9000（摩根大通7700 / 某机构9000→8200 / 高盛8700）", action: "保留（标注存疑）", note: "机构名与具体目标点位来自复盘转述，请核原片" },
        { source: "Rhino 12/18", raw: "AVGO 416/419/465、GOOGL 325/308/298、NFLX 65.5→90+、TRV 358–383", action: "保留（标注存疑）", note: "个股技术价位（含 TSM 买入价与 MSFT 启明星形态）建议下单前核实原图" },
        { source: "Rhino 12/18", raw: "原稿 ASR 误写为「sRG / SOXX」", action: "已确认修正 → ISRG（直觉外科）", note: "用户已核实原视频实为 ISRG（慢慢盘底但估值/位置偏高，已有仓位不急抢加）" },
        { source: "猫姐 12/18", raw: "BTC「周末守住 44.9（音）区间」", action: "保留原文（音译存疑）", note: "44.9 疑指 44.9k 或特定关键位，需对照原片确认" },
        { source: "猫姐 12/18", raw: "Anthropic 11/19上市、260根30mK、此前83现提至136；INTC 45/65/80", action: "保留原文", note: "标的上市日期与技术点位以原片图表为准" },
        { source: "A姐 12/19", raw: "12月初高点口述「标普 540 附近」", action: "保留原音（明显ASR误听）", note: "结合实盘与上下文疑为 SPX 7140（或 SPY 740），请务必核对原片" },
        { source: "A姐 12/19", raw: "QQQ 707–712 / IWM 270–271.9 / SPY 709–713 / 748–750 / NVDA 152→165", action: "保留原文", note: "口述技术目标与支撑区间，下单前请对照原片图表核实" },
        { source: "A姐 12/19", raw: "「向ラ versison」「保罗塔尔」「检查指引」「成组」", action: "按语义推断 → 向下反转/波动/减仓止盈/守住", note: "faster-whisper 混杂音译词，以原视频上下文为准" }
      ],
      victorPortfolio: {
        date: "2026-12-16",
        totalPct: 100,
        note: "12/16 盘前美股账户实盘仓位（不含A股/港股）；Victor 提示：不建议直接跟进个股，可参考仓位比例与严格止损纪律。",
        holdings: [
          { ticker: "GOOGL", pct: 30, color: "#5bc0eb", role: "第一重仓科技" },
          { ticker: "TSLA", pct: 15, color: "#36c99b", role: "核心科技成长" },
          { ticker: "CRCL", pct: 15, color: "#e6b463", role: "加密/金融科技" },
          { ticker: "DRAM", pct: 10, color: "#4db8b8", role: "存储芯片(12/16重点分析)" },
          { ticker: "NVDA", pct: 10, color: "#ec6d76", role: "AI算力(周线低10)" },
          { ticker: "SPCX", pct: 5, color: "#78b7e8", role: "太空/成长标的" },
          { ticker: "CAT", pct: 5, color: "#b79c68", role: "传统工业周期" },
          { ticker: "SOXX", pct: 5, color: "#48b08e", role: "半导体ETF(12/16重点分析)" },
          { ticker: "QQQM", pct: 5, color: "#7c90a8", role: "纳指100底仓ETF" }
        ],
        stopLoss: [
          { type: "不带杠杆 ETF", rule: "2% – 3% 止损", tone: "cyan" },
          { type: "2倍 / 3倍杠杆 ETF", rule: "5% – 7% 止损", tone: "amber" },
          { type: "个股止损", rule: "5% – 10%（波动小 5% / 波动大 10%）", tone: "bear" }
        ],
        indexLevels: [
          { sym: "VTI", support: "334, 330", resistance: "343, 347", note: "全美股市 ETF" },
          { sym: "纳指 100", support: "253, 249", resistance: "261, 265", note: "⚠️ 非常规 QQQ($639) 口径" },
          { sym: "道指 (DIA)", support: "474, 469", resistance: "480, 485", note: "4h 底部背离 + 日线低9" },
          { sym: "罗素 2000", support: "253, 249", resistance: "261, 265", note: "IWM/特定口径核对中" }
        ],
        etfPool: {
          unleveraged: "SPY, DIA, QQQ, IWM",
          leveraged3x: "UPRO, UDOW, TQQQ, TNA"
        }
      },
      maoCharts: [
        {
          sym: "SPY",
          title: "SPY · 猫姐关键点位原图",
          src: "assets/mao-spy-levels.jpg?v=20261229",
          updatedAt: "2026-12-28 收盘",
          note: "SPDR S&P 500 ETF (1D · AMEX) · 现 $738.58 / Post $738.82"
        },
        {
          sym: "QQQ",
          title: "QQQ · 猫姐关键点位原图",
          src: "assets/mao-qqq-levels.jpg?v=20261229",
          updatedAt: "2026-12-28 收盘",
          note: "Invesco QQQ Trust (1D · NASDAQ) · 收 $678.67 (-0.32%) / Post $679.00"
        }
      ]
    };
