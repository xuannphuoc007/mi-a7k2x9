"""Thẻ thị trường USD/VND, USDT/VND và chỉ số liên thị trường, kèm thay đổi 1 ngày / 7 ngày / 30 ngày.

Mọi số lấy từ snapshot hiện tại và các file lịch sử đã lưu; không có số thì để trống, không tự điền.

Quy ước phía giá theo góc nhìn NGƯỜI DÙNG:
- Người dùng MUA USDT trả giá ask P2P  <->  người dùng MUA USD ở ngân hàng trả giá BÁN của ngân hàng.
- Người dùng BÁN USDT nhận giá bid P2P <->  người dùng BÁN USD cho ngân hàng nhận giá MUA (chuyển khoản).
"""
from __future__ import annotations

import datetime as dt
import math
import statistics

FORMULAS = {
    "premium_ref": "(USDT/VND P2P giữa ÷ USD/VND quốc tế − 1) × 100",
    "premium_buy": "(Giá MUA USDT trên P2P (ask) ÷ giá BÁN USD của Vietcombank − 1) × 100",
    "premium_sell": "(Giá BÁN USDT trên P2P (bid) ÷ giá MUA USD chuyển khoản của Vietcombank − 1) × 100",
    "gap": "USDT/VND P2P giữa − USD/VND quốc tế (đồng)",
    "spread": "Ask − Bid; Spread % = (Ask − Bid) ÷ giữa × 100, giữa = (Ask + Bid) ÷ 2",
    "liquidity": "Tổng USDT chào trong vùng ±0,5% quanh giá tốt nhất, cộng các sàn (bỏ sàn có độ sâu > 10 lần trung vị các sàn khác)",
    "imbalance": "(Độ sâu phía mua − độ sâu phía bán) ÷ (tổng hai phía) × 100",
    "volatility": "Độ lệch chuẩn của % thay đổi ngày qua ngày (giá đóng/ngày lưu)",
    "exchange_dev": "(Giá giữa của sàn ÷ trung vị giá giữa 4 sàn − 1) × 100",
}
BANKS = (("vcb", "Vietcombank"), ("bidv", "BIDV"), ("tcb", "Techcombank"))
PLATFORMS = {"binance": "Binance", "okx": "OKX", "bybit": "Bybit", "bitget": "Bitget"}
HORIZONS = (("1d", 1), ("7d", 7), ("30d", 30))


def _m(snap: dict, key: str) -> dict:
    return (snap.get("metrics") or {}).get(key) or {}


def _closes(snap: dict) -> dict[str, float]:
    return {dt.datetime.fromtimestamp(c["time"], dt.timezone.utc).strftime("%Y-%m-%d"): c["close"]
            for c in ((snap.get("candles") or {}).get("usdvnd_market") or {}).get("1d") or []}


def _size_row(platform: dict, size: int | None) -> dict | None:
    rows = platform.get("by_size") or []
    return next((r for r in rows if r.get("size_vnd") == size), None)


def _ex_price(snap: dict, pid: str, size: int | None, field: str) -> float | None:
    p = (((snap.get("tables") or {}).get("p2p") or {}).get("platforms") or {}).get(pid) or {}
    r = _size_row(p, size)
    return r.get(field) if r else None


def _past(hist: dict[int, dict], days: int, getter) -> tuple[float | None, str | None]:
    """Giá trị ở khoảng `days` ngày trước: lấy ngày lưu gần nhất từ days đến days+4 ngày trước."""
    for d in range(days, days + 5):
        h = hist.get(d)
        if h:
            v = getter(h)
            if v:
                return v, h.get("date")
    return None, None


def _changes(now: float | None, hist: dict, getter) -> dict:
    out = {}
    for name, days in HORIZONS:
        prev, date = _past(hist, days, getter) if now else (None, None)
        out[name] = ({"abs": now - prev, "pct": (now / prev - 1) * 100, "since": date}
                     if now and prev else None)
    return out


def _row(key, label, value, unit, source, as_of, ch=None, hint=None, formula=None) -> dict:
    return {"key": key, "label": label, "value": value, "unit": unit, "source": source, "as_of": as_of,
            "ch": ch or {}, "hint": hint, "formula": formula}


def _metric_row(snap, hist, key, label, hint=None) -> dict | None:
    m = _m(snap, key)
    v = m.get("value")
    if v is None:
        return None
    ch = _changes(v, hist, lambda h: ((h.get("metrics") or {}).get(key) or {}).get("value"))
    return _row(key, label, v, m.get("unit", "VND"), m.get("source"), m.get("timestamp"), ch, hint or m.get("note"))


def usdvnd_rows(snap: dict, hist: dict, today: str) -> list[dict]:
    rows = []
    m = _m(snap, "usdvnd_market")
    if m.get("value") is not None:
        closes = _closes(snap)
        def getter_for(days):
            target = (dt.date.fromisoformat(today) - dt.timedelta(days=days)).isoformat()
            ds = [d for d in closes if d <= target]
            return closes[max(ds)] if ds else None, (max(ds) if ds else None)
        ch = {}
        for name, days in HORIZONS:
            prev, date = getter_for(days)
            ch[name] = {"abs": m["value"] - prev, "pct": (m["value"] / prev - 1) * 100, "since": date} if prev else None
        rows.append(_row("usdvnd_market", "USD/VND quốc tế (Investing)", m["value"], "VND", m.get("source"),
                         m.get("timestamp"), ch, "Giá tham chiếu quốc tế, không phải giá ngân hàng"))
    for key, label in (("sbv_central_rate", "Tỷ giá trung tâm NHNN"), ("usdvnd_interbank", "Liên ngân hàng (giá chốt phiên)")):
        r = _metric_row(snap, hist, key, label)
        if r:
            rows.append(r)
    for bid, name in BANKS:
        for f, side in (("buy_transfer", "mua CK"), ("sell", "bán")):
            r = _metric_row(snap, hist, f"usdvnd_{bid}_{f}", f"{name} {side}")
            if r:
                rows.append(r)
    for f, side in (("buy", "mua"), ("sell", "bán")):
        r = _metric_row(snap, hist, f"usdvnd_free_{f}", f"Chợ đen {side}")
        if r:
            rows.append(r)
    return rows


def usdt_block(snap: dict, hist: dict) -> dict:
    p2p = (snap.get("tables") or {}).get("p2p") or {}
    size = (p2p.get("config") or {}).get("reference_size_vnd")
    exchanges = []
    for pid, name in PLATFORMS.items():
        ask, bid = _ex_price(snap, pid, size, "ask"), _ex_price(snap, pid, size, "bid")
        if ask is None and bid is None:
            continue
        mid = (ask + bid) / 2 if ask and bid else None
        plat = (p2p.get("platforms") or {}).get(pid) or {}
        get_mid = lambda h, pid=pid: (_ex_price(h, pid, size, "mid")  # noqa: E731
                                     or None)
        exchanges.append({
            "id": pid, "name": name, "ask": ask, "bid": bid, "mid": mid,
            "spread": ask - bid if ask and bid else None,
            "spread_pct": (ask - bid) / mid * 100 if ask and bid else None,
            "depth_ask_usdt": plat.get("depth_ask_usdt"), "depth_bid_usdt": plat.get("depth_bid_usdt"),
            "as_of": plat.get("timestamp"), "ch": _changes(mid, hist, get_mid),
        })
    mids = [e["mid"] for e in exchanges if e["mid"]]
    med = statistics.median(mids) if mids else None
    for e in exchanges:
        e["dev_pct"] = (e["mid"] / med - 1) * 100 if e["mid"] and med else None
    asks = [e for e in exchanges if e["ask"]]
    bids = [e for e in exchanges if e["bid"]]
    best_buy = min(asks, key=lambda e: e["ask"]) if asks else None    # người dùng MUA USDT rẻ nhất
    best_sell = max(bids, key=lambda e: e["bid"]) if bids else None   # người dùng BÁN USDT được giá nhất
    summary = []
    for key, label in (("usdtvnd_p2p_ask", "Giá mua USDT (trung vị 4 sàn)"), ("usdtvnd_p2p_bid", "Giá bán USDT (trung vị 4 sàn)"),
                       ("usdtvnd_p2p_mid", "Giá giữa (trung vị 4 sàn)")):
        r = _metric_row(snap, hist, key, label)
        if r:
            summary.append(r)
    return {"size_vnd": size, "exchanges": exchanges, "median_mid": med,
            "best_buy": {"exchange": best_buy["name"], "price": best_buy["ask"]} if best_buy else None,
            "best_sell": {"exchange": best_sell["name"], "price": best_sell["bid"]} if best_sell else None,
            "summary": summary}


def _daily_pct_changes(values: list[float]) -> list[float]:
    return [(b / a - 1) * 100 for a, b in zip(values, values[1:]) if a and b]


def _stdev(xs: list[float]) -> float | None:
    return statistics.stdev(xs) if len(xs) >= 5 else None


def premium_history(snap: dict, hist: dict, today: str) -> list[dict]:
    """Lịch sử premium theo ngày (cũ -> mới): so với giá quốc tế, phía mua, phía bán."""
    closes = _closes(snap)
    out: dict[str, dict] = {}
    days = [(h.get("date"), h) for h in hist.values() if h.get("date")] + [(today, snap)]
    for d, h in days:
        g = lambda k, h=h: ((h.get("metrics") or {}).get(k) or {}).get("value")  # noqa: E731
        mid, ask, bid = g("usdtvnd_p2p_mid"), g("usdtvnd_p2p_ask"), g("usdtvnd_p2p_bid")
        vs, vb = g("usdvnd_vcb_sell"), g("usdvnd_vcb_buy_transfer")
        intl = g("usdvnd_market") if h is snap else closes.get(d)
        row = {"date": d, "mid": mid, "intl": intl,
               "ref": (mid / intl - 1) * 100 if mid and intl else None,
               "buy": (ask / vs - 1) * 100 if ask and vs else None,
               "sell": (bid / vb - 1) * 100 if bid and vb else None,
               "spread_pct": (ask - bid) / ((ask + bid) / 2) * 100 if ask and bid else None}
        if any(row[k] is not None for k in ("ref", "buy", "sell")):
            out[d] = row
    return [out[d] for d in sorted(out)]


def _avg(rows: list[dict], key: str, n: int) -> float | None:
    xs = [r[key] for r in rows[-n:] if r.get(key) is not None]
    return sum(xs) / len(xs) if xs else None


def _liquidity_change(hist: dict, kept: list[dict], now_total: float) -> float | None:
    """% thay đổi độ sâu so với ngày lưu trước, chỉ cộng đúng các sàn đang được tính hôm nay."""
    names = {e["id"] for e in kept}
    for d in range(1, 5):
        plats = ((((hist.get(d) or {}).get("tables") or {}).get("p2p") or {}).get("platforms") or {})
        vals = [(p.get("depth_ask_usdt"), p.get("depth_bid_usdt")) for pid, p in plats.items() if pid in names]
        if vals and len(vals) == len(names) and all(a is not None and b is not None for a, b in vals):
            prev = sum(a + b for a, b in vals)
            return (now_total / prev - 1) * 100 if prev else None
    return None


def cross_rows(snap: dict, hist: dict, usdt: dict, prem: list[dict]) -> list[dict]:
    g = lambda k: _m(snap, k).get("value")  # noqa: E731
    ts = _m(snap, "usdtvnd_p2p_mid").get("timestamp")
    src = "Tính từ P2P (4 sàn) và Investing / Vietcombank"
    rows = []
    now = prem[-1] if prem else {}
    past = prem[:-1]
    for key, label in (("ref", "Premium USDT so với USD/VND quốc tế"), ("buy", "Premium phía mua (P2P ask so với VCB bán)"),
                       ("sell", "Premium phía bán (P2P bid so với VCB mua CK)")):
        v = now.get(key)
        if v is None:
            continue
        a7, a30 = _avg(past, key, 7), _avg(past, key, 30)
        xs = [r[key] for r in past[-30:] if r.get(key) is not None]
        sd = statistics.stdev(xs) if len(xs) >= 5 else None
        rows.append(_row(f"premium_{key}", label, v, "%", src, ts, hint=(
            f"TB 7 ngày {a7:.2f}%, TB 30 ngày {a30:.2f}% ({len(xs)} ngày có số)".replace(".", ",") if a7 is not None and a30 is not None else None),
            formula=FORMULAS[f"premium_{key}"]) | {
            "avg7": a7, "avg30": a30, "dev": v - a30 if a30 is not None else None,
            "z": (v - a30) / sd if sd else None})
    mid, intl = g("usdtvnd_p2p_mid"), g("usdvnd_market")
    if mid and intl:
        rows.append(_row("gap", "Chênh P2P – USD/VND quốc tế", mid - intl, "VND", src, ts, formula=FORMULAS["gap"]))
    ask, bid = g("usdtvnd_p2p_ask"), g("usdtvnd_p2p_bid")
    if ask and bid:
        sp = ask - bid
        rows.append(_row("spread", "Spread P2P (trung vị)", sp, "VND", src, ts,
                         hint=f"{sp / ((ask + bid) / 2) * 100:.2f}% giá giữa".replace(".", ","), formula=FORMULAS["spread"])
                    | {"pct": sp / ((ask + bid) / 2) * 100})
    # Độ sâu: loại sàn có một phía lớn hơn 10 lần trung vị các sàn còn lại (thường là một quảng cáo
    # khai khối lượng ảo) để một quảng cáo không làm sai cả thị trường.
    ex = [e for e in usdt["exchanges"] if e.get("depth_ask_usdt") is not None and e.get("depth_bid_usdt") is not None]
    outliers = []
    for side in ("depth_ask_usdt", "depth_bid_usdt"):
        for e in ex:
            others = [o[side] for o in ex if o is not e]
            if others and statistics.median(others) > 0 and e[side] > 10 * statistics.median(others):
                outliers.append(e["name"])
    kept = [e for e in ex if e["name"] not in outliers]
    if kept:
        tot_a = sum(e["depth_ask_usdt"] for e in kept)
        tot_b = sum(e["depth_bid_usdt"] for e in kept)
        excl = f" Không tính {', '.join(sorted(set(outliers)))} (độ sâu bất thường, nghi quảng cáo khai khối lượng ảo)." if outliers else ""
        rows.append(_row("liquidity", f"Thanh khoản P2P (độ sâu ±0,5%, {len(kept)} sàn)", tot_a + tot_b, "USDT", src, ts,
                         hint=f"Phía bán USDT {tot_a:,.0f} · phía mua USDT {tot_b:,.0f}.".replace(",", ".") + excl,
                         formula=FORMULAS["liquidity"]) | {"ask": tot_a, "bid": tot_b, "excluded": sorted(set(outliers)),
                                                           "ch_1d_pct": _liquidity_change(hist, kept, tot_a + tot_b)})
        if tot_a + tot_b > 0:
            imb = (tot_b - tot_a) / (tot_a + tot_b) * 100
            rows.append(_row("imbalance", "Mất cân bằng mua/bán", imb, "%", src, ts,
                             hint=("Dương: lượng muốn mua USDT lớn hơn lượng chào bán" if imb > 0
                                   else "Âm: lượng chào bán USDT lớn hơn lượng muốn mua") + "." + excl,
                             formula=FORMULAS["imbalance"]))
    p2p_mids = [r for r in sorted(((h.get("date"), ((h.get("metrics") or {}).get("usdtvnd_p2p_mid") or {}).get("value"))
                                   for h in hist.values() if h.get("date")))]
    vals = [v for _, v in p2p_mids if v] + ([mid] if mid else [])
    sd = _stdev(_daily_pct_changes(vals[-31:]))
    if sd is not None:
        rows.append(_row("vol_p2p", "Biến động P2P (30 ngày)", sd, "%", src, ts,
                         hint=f"Độ lệch chuẩn thay đổi ngày, {len(vals[-31:]) - 1} phiên", formula=FORMULAS["volatility"]))
    closes = _closes(snap)
    cl = [closes[d] for d in sorted(closes)][-31:]
    sdi = _stdev(_daily_pct_changes(cl))
    if sdi is not None:
        rows.append(_row("vol_usdvnd", "Biến động USD/VND quốc tế (30 phiên)", sdi, "%", "Investing.com (tính)", ts,
                         formula=FORMULAS["volatility"]))
    devs = [e for e in usdt["exchanges"] if e.get("dev_pct") is not None]
    if devs:
        far = max(devs, key=lambda e: abs(e["dev_pct"]))
        rows.append(_row("exchange_dev", "Sàn lệch nhiều nhất", far["dev_pct"], "%", src, ts,
                         hint=f"{far['name']} so với trung vị 4 sàn", formula=FORMULAS["exchange_dev"]))
    return rows


def _clean(x):
    if isinstance(x, float):
        return None if math.isnan(x) or math.isinf(x) else round(x, 6)
    if isinstance(x, dict):
        return {k: _clean(v) for k, v in x.items()}
    if isinstance(x, list):
        return [_clean(v) for v in x]
    return x


def build(snap: dict, hist: dict[int, dict], today: dt.date) -> dict:
    t = today.isoformat()
    usdt = usdt_block(snap, hist)
    prem = premium_history(snap, hist, t)
    return _clean({"usdvnd": usdvnd_rows(snap, hist, t), "usdt": usdt, "cross": cross_rows(snap, hist, usdt, prem),
                   "premium_history": prem, "formulas": FORMULAS,
                   "note": "VietinBank chưa có nguồn tỷ giá lấy tự động; đang dùng Vietcombank, BIDV, Techcombank."})
