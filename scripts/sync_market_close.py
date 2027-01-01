#!/usr/bin/env python3
"""
Daily US Market Close Sync for Xuanji US Market Desk (璇玑点位观测台).
Runs at 06:00 Beijing Time (22:00 UTC Mon–Fri) via GitHub Actions.
Fetches official closing prices for SPX (^GSPC), SPY, IXIC (^IXIC), QQQ, DJI (^DJI), and VIX (^VIX),
then updates window.INITIAL_DATA.marketHistory and window.INITIAL_DATA.meta inside data.js.
"""

from __future__ import annotations

import datetime as dt
import json
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "data.js"

SYMBOLS = {
    "spx": "%5EGSPC",
    "spy": "SPY",
    "ixic": "%5EIXIC",
    "qqq": "QQQ",
    "dji": "%5EDJI",
    "vix": "%5EVIX",
}


def fetch_yahoo_daily(encoded_symbol: str) -> dict[str, dict]:
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{encoded_symbol}?range=10d&interval=1d"
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) StarlightUSDesk/1.0"},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    result = payload["chart"]["result"][0]
    timestamps = result.get("timestamp", [])
    quote = result["indicators"]["quote"][0]
    opens = quote.get("open", [])
    highs = quote.get("high", [])
    lows = quote.get("low", [])
    closes = quote.get("close", [])
    volumes = quote.get("volume", [])

    # Convert UTC timestamps to US Eastern date (approx UTC-5 in winter / UTC-4 in summer)
    out: dict[str, dict] = {}
    for i, ts in enumerate(timestamps):
        if closes[i] is None:
            continue
        # Yahoo daily bars are timestamped at market open (13:30 or 14:30 UTC), same calendar date as ET
        d_str = dt.datetime.fromtimestamp(ts, tz=dt.timezone.utc).strftime("%Y-%m-%d")
        out[d_str] = {
            "open": round(float(opens[i]), 2) if opens[i] is not None else None,
            "high": round(float(highs[i]), 2) if highs[i] is not None else None,
            "low": round(float(lows[i]), 2) if lows[i] is not None else None,
            "close": round(float(closes[i]), 2),
            "vol_m": round(float(volumes[i]) / 1e6, 2) if volumes[i] is not None else None,
        }
    return out


def pct_chg(curr: float | None, prev: float | None) -> float | None:
    if curr is None or prev is None or prev == 0:
        return None
    return round(((curr - prev) / prev) * 100.0, 2)


def build_auto_note(
    date_str: str,
    spy: float | None,
    spy_chg: float | None,
    spx: float | None,
    qqq: float | None = None,
) -> str:
    notes = [f"06:00 BJT 自动采集 ({date_str} 收盘)"]
    if spy is not None:
        if spy < 670:
            notes.append(f"A姐: SPY {spy:.2f} 进入 660~670 缺口区")
        elif spy < 678:
            notes.append(f"A姐: SPY {spy:.2f} 考验 678~673 支撑")
        elif spy < 690:
            notes.append(f"A姐: SPY {spy:.2f} 位于 690 下方")
        else:
            notes.append(f"A姐: SPY {spy:.2f} 重返 690 上方")
    if spx is not None:
        if spx < 6800:
            notes.append(f"Rhino: SPX {spx:,.2f} 失守 6800 生死线")
        else:
            notes.append(f"Rhino: SPX {spx:,.2f} 守在 6800 上方")
    if qqq is not None:
        if qqq >= 640:
            notes.append(f"猫姐: QQQ {qqq:.2f} 收复 640 撤对冲线")
        else:
            notes.append(f"猫姐: QQQ {qqq:.2f} 低于 640 维持轻对冲")
    if spy_chg is not None:
        notes.append(f"SPY {spy_chg:+.2f}%")
    return "；".join(notes)


def main() -> int:
    data_js = DATA_JS.read_text(encoding="utf-8")

    # Fetch all series
    series = {k: fetch_yahoo_daily(sym) for k, sym in SYMBOLS.items()}
    spx_dates = sorted(series["spx"].keys())
    if len(spx_dates) < 2:
        print("Insufficient Yahoo Finance data.", file=sys.stderr)
        return 1

    latest_date = spx_dates[-1]
    prev_date = spx_dates[-2]

    def get_val(key: str, d: str, field: str = "close"):
        row = series[key].get(d)
        return row[field] if row else None

    spx_c = get_val("spx", latest_date)
    spy_c = get_val("spy", latest_date)
    ixic_c = get_val("ixic", latest_date)
    qqq_c = get_val("qqq", latest_date)
    dji_c = get_val("dji", latest_date)
    vix_c = get_val("vix", latest_date)

    spx_chg = pct_chg(spx_c, get_val("spx", prev_date))
    spy_chg = pct_chg(spy_c, get_val("spy", prev_date))
    ixic_chg = pct_chg(ixic_c, get_val("ixic", prev_date))
    qqq_chg = pct_chg(qqq_c, get_val("qqq", prev_date))

    new_row = {
        "date": latest_date,
        "spx": spx_c,
        "spxChg": spx_chg,
        "spy": spy_c,
        "spyO": get_val("spy", latest_date, "open"),
        "spyH": get_val("spy", latest_date, "high"),
        "spyL": get_val("spy", latest_date, "low"),
        "spyChg": spy_chg,
        "spyVol": get_val("spy", latest_date, "vol_m"),
        "ixic": ixic_c,
        "ixicChg": ixic_chg,
        "qqq": qqq_c,
        "qqqChg": qqq_chg,
        "dji": dji_c,
        "vix": vix_c,
        "note": build_auto_note(latest_date, spy_c, spy_chg, spx_c, qqq_c),
    }

    # Format JS object row compactly matching existing index.html style
    def js_val(v):
        return "null" if v is None else json.dumps(v, ensure_ascii=False)

    js_line = (
        f'        {{ date: {js_val(new_row["date"])}, spx: {js_val(new_row["spx"])}, '
        f'spxChg: {js_val(new_row["spxChg"])}, spy: {js_val(new_row["spy"])}, '
        f'spyO: {js_val(new_row["spyO"])}, spyH: {js_val(new_row["spyH"])}, '
        f'spyL: {js_val(new_row["spyL"])}, spyChg: {js_val(new_row["spyChg"])}, '
        f'spyVol: {js_val(new_row["spyVol"])}, ixic: {js_val(new_row["ixic"])}, '
        f'ixicChg: {js_val(new_row["ixicChg"])}, qqq: {js_val(new_row["qqq"])}, '
        f'qqqChg: {js_val(new_row["qqqChg"])}, dji: {js_val(new_row["dji"])}, '
        f'vix: {js_val(new_row["vix"])}, note: {js_val(new_row["note"])} }}'
    )

    # Replace existing row ONLY inside marketHistory array, or append before its closing bracket
    hist_pat = re.compile(r'(marketHistory:\s*\[[\s\S]*?)(\n\s*\],)', re.MULTILINE)
    m = hist_pat.search(data_js)
    if not m:
        print("Could not locate marketHistory array in data.js", file=sys.stderr)
        return 1

    hist_body = m.group(1)
    existing_pat = re.compile(rf'^(\s*\{{ date: "{re.escape(latest_date)}",.*?\}})(,?)$', re.MULTILINE)
    if existing_pat.search(hist_body):
        hist_body = existing_pat.sub(lambda match: js_line + match.group(2), hist_body, count=1)
    else:
        hist_body = hist_body.rstrip()
        if not hist_body.endswith(","):
            hist_body += ","
        hist_body = hist_body + "\n" + js_line

    data_js = data_js[: m.start()] + hist_body + m.group(2) + data_js[m.end() :]

    # Update meta timestamps (Beijing Time UTC+8)
    bjt_now = dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=8)
    updated_at = bjt_now.strftime("%Y-%m-%d %H:%M BJT")
    as_of = bjt_now.strftime("%Y-%m-%d")

    data_js = re.sub(r'updatedAt:\s*"[^"]*"', f'updatedAt: "{updated_at}"', data_js, count=1)
    data_js = re.sub(r'asOfDate:\s*"[^"]*"', f'asOfDate: "{as_of}"', data_js, count=1)
    data_js = re.sub(r'lastMarketDate:\s*"[^"]*"', f'lastMarketDate: "{latest_date}"', data_js, count=1)

    DATA_JS.write_text(data_js, encoding="utf-8")
    print(f"Synced {latest_date}: SPX={spx_c}, SPY={spy_c}, IXIC={ixic_c}, QQQ={qqq_c}, VIX={vix_c}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
