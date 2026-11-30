"""Nhận định hôm nay: USD/VND quốc tế, P2P USDT/VND, chênh lệch giữa hai bên và USDT.

Viết bằng quy tắc cố định từ số liệu đã thu thập (không dùng AI, không dự đoán, không khuyến nghị).
Mỗi dòng có mức: "ok" (bình thường), "watch" (đáng chú ý), "alert" (bất thường) và giờ lấy số.

Mốc so sánh chính của chênh lệch P2P là USD/VND quốc tế (Investing.com) vì sát thị trường nhất;
chênh lệch so với Vietcombank bán vẫn ghi kèm.
"""
from __future__ import annotations

import datetime as dt
import statistics

from .digest import n0, pct

LEVEL_ORDER = {"ok": 0, "watch": 1, "alert": 2}
# Chỉ số có giờ lấy: số "trực tiếp" cũ hơn 6 giờ, số công bố theo ngày cũ hơn 2 ngày là trễ
FRESH = [
    ("usdvnd_market", "USD/VND quốc tế (Investing)", 6),
    ("usdtvnd_p2p_mid", "P2P USDT/VND", 6),
    ("usdvnd_free_sell", "Đô chợ đen", 6),
    ("usdt_price", "Giá USDT/USD", 6),
    ("usdvnd_vcb_sell", "Vietcombank", 48),
    ("sbv_central_rate", "Tỷ giá trung tâm NHNN", 48),
    ("usdvnd_interbank", "Liên ngân hàng (VIRA)", 48),
]


def _m(snap: dict, key: str) -> dict:
    return snap.get("metrics", {}).get(key) or {}


def _v(snap: dict, key: str) -> float | None:
    return _m(snap, key).get("value")


def _prev(hist: dict[int, dict], key: str, max_days: int = 7) -> tuple[float | None, str | None]:
    """Giá trị gần nhất trước hôm nay trong lịch sử đã lưu, kèm ngày."""
    for d in range(1, max_days + 1):
        h = hist.get(d)
        v = ((h or {}).get("metrics", {}).get(key) or {}).get("value") if h else None
        if v:
            return v, h.get("date")
    return None, None


def _chg(now: float | None, prev: float | None) -> float | None:
    return (now / prev - 1) * 100 if now and prev else None


def _day_changes(hist: dict, key: str) -> list[float]:
    """Thay đổi % ngày qua ngày của một chỉ số trong lịch sử đã lưu (cũ -> mới)."""
    pts = sorted((h["date"], (h.get("metrics", {}).get(key) or {}).get("value")) for h in hist.values() if h.get("date"))
    pts = [(d, v) for d, v in pts if v]
    return [(b / a - 1) * 100 for (_, a), (_, b) in zip(pts, pts[1:])]


def _rank_level(ch: float, past: list[float], fixed: tuple[float, float]) -> tuple[str, str]:
    """Mức của một thay đổi so với chính lịch sử của nó; ít lịch sử thì dùng ngưỡng cố định."""
    a = abs(ch)
    if len(past) >= 10:
        absp = sorted(abs(x) for x in past)
        p90, mx = statistics.quantiles(absp, n=10)[-1], absp[-1]
        if a > mx:
            return "alert", f" Biến động lớn nhất trong {len(past)} phiên đã lưu (trước đó lớn nhất {pct(mx, False)})."
        if a > p90:
            return "watch", f" Lớn hơn 90% số phiên đã lưu (thường dưới {pct(p90, False)})."
        return "ok", f" Mức thường gặp (90% số phiên dưới {pct(p90, False)})."
    return ("alert" if a > fixed[1] else "watch" if a > fixed[0] else "ok"), ""


def _dm(date: str | None) -> str:
    return "/".join(reversed(date.split("-")[1:])) if date else ""


def _closes(snap: dict) -> dict[str, float]:
    """Giá đóng nến ngày USD/VND (Investing) theo ngày."""
    return {dt.datetime.fromtimestamp(c["time"], dt.timezone.utc).strftime("%Y-%m-%d"): c["close"]
            for c in ((snap.get("candles") or {}).get("usdvnd_market") or {}).get("1d") or []}


def _row(key: str, tag: str, level: str, text: str, as_of: str | None) -> dict:
    return {"key": key, "tag": tag, "level": level, "text": text, "as_of": as_of}


def _usdvnd(snap: dict, today: str, band: float) -> tuple[dict | None, float | None]:
    now = _v(snap, "usdvnd_market")
    if now is None:
        return None, None
    closes = _closes(snap)
    prev_day = max((d for d in closes if d < today), default=None)
    prev = closes.get(prev_day) if prev_day else None
    ch = _chg(now, prev)
    if ch is None:
        return _row("usdvnd", "USD/VND", "ok", f"USD/VND quốc tế {n0(now)}.", _m(snap, "usdvnd_market").get("timestamp")), None
    a = abs(ch)
    level = "alert" if a > band else "watch" if a > band * 2 / 3 else "ok"
    state = (f"vượt biên ±{band:g}%".replace(".", ",") if a > band
             else f"đã đi {a / band * 100:.0f}% biên ±{band:g}%".replace(".", ",") if level == "watch"
             else f"trong biên ±{band:g}%".replace(".", ","))
    text = f"USD/VND quốc tế {n0(now)}, {pct(ch)} so với đóng cửa {_dm(prev_day)} ({n0(prev)}): {state}."
    return _row("usdvnd", "USD/VND", level, text, _m(snap, "usdvnd_market").get("timestamp")), ch


def _p2p(snap: dict, hist: dict) -> tuple[dict | None, float | None]:
    mid, bid, ask = _v(snap, "usdtvnd_p2p_mid"), _v(snap, "usdtvnd_p2p_bid"), _v(snap, "usdtvnd_p2p_ask")
    if not mid:
        return None, None
    prev, pday = _prev(hist, "usdtvnd_p2p_mid")
    ch = _chg(mid, prev)
    parts = [f"P2P USDT/VND giữa {n0(mid)}"]
    if bid and ask:
        parts[0] += f" (mua {n0(ask)} / bán {n0(bid)})"
    if ch is not None:
        parts.append(f"{pct(ch)} so với {_dm(pday)} ({n0(prev)})")
    text = ", ".join(parts) + "."
    if bid and ask:
        sp = ask - bid
        text += f" Chênh mua – bán {n0(sp)} đồng ({pct(sp / bid * 100, False)})."
    level, ctx = _rank_level(ch, _day_changes(hist, "usdtvnd_p2p_mid"), (0.3, 0.5)) if ch is not None else ("ok", "")
    return _row("p2p", "P2P", level, text + ctx, _m(snap, "usdtvnd_p2p_mid").get("timestamp")), ch


def premium_history(snap: dict, hist: dict, today: str) -> list[list]:
    """Chênh lệch P2P giữa so với USD/VND quốc tế (đóng cửa cùng ngày), theo ngày, cũ -> mới."""
    closes = _closes(snap)
    pts: dict[str, float] = {}
    for h in hist.values():
        d, mid = h.get("date"), (h.get("metrics", {}).get("usdtvnd_p2p_mid") or {}).get("value")
        if d and mid and closes.get(d):
            pts[d] = (mid / closes[d] - 1) * 100
    mid, intl = _v(snap, "usdtvnd_p2p_mid"), _v(snap, "usdvnd_market")
    if mid and intl:
        pts[today] = (mid / intl - 1) * 100
    return [[d, round(pts[d], 4)] for d in sorted(pts)]


def _premium(snap: dict, series: list[list]) -> tuple[dict | None, dict]:
    mid, intl, vcb = _v(snap, "usdtvnd_p2p_mid"), _v(snap, "usdvnd_market"), _v(snap, "usdvnd_vcb_sell")
    stats: dict = {"series": series, "n": max(len(series) - 1, 0)}
    if not (mid and intl):
        return None, stats
    now = (mid / intl - 1) * 100
    stats["now"] = now
    past = [v for _, v in series[:-1]]
    level, band_txt = "ok", ""
    if len(past) >= 10:
        q = statistics.quantiles(past, n=10)
        p10, p90, lo, hi = q[0], q[-1], min(past), max(past)
        stats.update(p10=p10, p50=statistics.median(past), p90=p90, min=lo, max=hi)
        if now > hi or now < lo:
            level = "alert"
            band_txt = f" {'Cao' if now > hi else 'Thấp'} nhất trong {len(past)} ngày đã lưu."
        elif now > p90 or now < p10:
            level = "watch"
            band_txt = (f" {'Cao' if now > p90 else 'Thấp'} hơn vùng thường gặp "
                        f"({pct(p10, False)} – {pct(p90, False)}, {len(past)} ngày).")
        else:
            band_txt = f" Trong vùng thường gặp ({pct(p10, False)} – {pct(p90, False)}, {len(past)} ngày)."
    else:
        band_txt = f" Mới có {len(past)} ngày lịch sử, chưa đủ để nói cao hay thấp."
    text = f"P2P cao hơn USD/VND quốc tế {pct(now, False)} ({n0(mid - intl)} đồng)."
    if vcb:
        text += f" So với Vietcombank bán: {pct((mid / vcb - 1) * 100)}."
    return _row("premium", "Chênh lệch", level, text + band_txt, _m(snap, "usdtvnd_p2p_mid").get("timestamp")), stats


def _link(snap: dict, hist: dict, ch_intl: float | None, ch_p2p: float | None) -> dict | None:
    """Mối liên hệ: P2P, chợ đen và tỷ giá quốc tế đi cùng hay ngược chiều so với phiên trước."""
    free = _v(snap, "usdvnd_free_sell")
    pfree, _ = _prev(hist, "usdvnd_free_sell")
    ch_free = _chg(free, pfree)
    if ch_p2p is None or ch_intl is None:
        return None
    word = lambda c: "tăng" if c >= 0.1 else "giảm" if c <= -0.1 else "đứng yên"  # noqa: E731
    w_p2p, w_intl = word(ch_p2p), word(ch_intl)
    bits = [f"So với phiên trước: P2P {w_p2p} ({pct(ch_p2p)})"]
    if ch_free is not None:
        bits.append(f"chợ đen {word(ch_free)} ({pct(ch_free)})")
    bits.append(f"USD/VND quốc tế {w_intl} ({pct(ch_intl)})")
    text = ", ".join(bits) + ". "
    gap = ch_p2p - ch_intl
    widen = "nới rộng" if gap > 0 else "thu hẹp"
    if w_p2p == w_intl:
        text += "P2P đi cùng chiều tỷ giá quốc tế." if w_p2p != "đứng yên" else "Cả hai cùng đứng yên."
        level = "ok"
    elif w_intl == "đứng yên":
        same_free = ch_free is not None and word(ch_free) == w_p2p
        text += (("Thị trường tự do (P2P và chợ đen) cùng " if same_free else "P2P ") + w_p2p
                 + f" trong khi tỷ giá quốc tế gần như đứng yên, nên chênh lệch {widen}.")
        level = "watch" if abs(gap) > 0.3 else "ok"
    elif w_p2p == "đứng yên":
        text += f"P2P gần như đứng yên trong khi tỷ giá quốc tế {w_intl}, nên chênh lệch {widen}."
        level = "watch" if abs(gap) > 0.3 else "ok"
    else:
        text += f"P2P đi ngược chiều tỷ giá quốc tế, chênh lệch {widen}."
        level = "watch"
    mid = _v(snap, "usdtvnd_p2p_mid")
    if mid and free:
        d = (mid / free - 1) * 100
        text += f" P2P giữa {'cao' if d >= 0 else 'thấp'} hơn chợ đen bán {pct(abs(d), False)}."
    return _row("link", "Liên hệ", level, text, _m(snap, "usdtvnd_p2p_mid").get("timestamp"))


def _usdt(snap: dict) -> dict | None:
    dev, price = _v(snap, "usdt_peg_dev"), _v(snap, "usdt_price")
    if dev is None:
        return None
    a = abs(dev)
    level = "alert" if a >= 0.3 else "watch" if a >= 0.1 else "ok"
    meaning = ("USDT giữ giá sát 1 USD." if level == "ok" else
               "USDT lệch khỏi 1 USD nhiều hơn bình thường, theo dõi thêm." if level == "watch" else
               "USDT lệch mạnh khỏi 1 USD.")
    head = f"USDT {price:.4f} USD".replace(".", ",") if price else "USDT"
    return _row("usdt", "USDT", level, f"{head}, lệch {pct(dev)} so với 1 USD. {meaning}",
                _m(snap, "usdt_peg_dev").get("timestamp"))


def _fresh(snap: dict, now: dt.datetime) -> list[dict]:
    out = []
    for key, label, max_h in FRESH:
        ts = _m(snap, key).get("timestamp")
        if not ts:
            out.append({"key": key, "label": label, "as_of": None, "age_h": None, "max_h": max_h, "stale": True})
            continue
        t = dt.datetime.fromisoformat(ts)
        age = (now - t).total_seconds() / 3600
        out.append({"key": key, "label": label, "as_of": ts, "age_h": round(age, 1), "max_h": max_h, "stale": age > max_h})
    return out


def build(snap: dict, hist: dict[int, dict], today: dt.date, now: dt.datetime, band: float = 0.3) -> dict:
    t = today.isoformat()
    r_usd, ch_intl = _usdvnd(snap, t, band)
    r_p2p, ch_p2p = _p2p(snap, hist)
    series = premium_history(snap, hist, t)
    r_prem, prem = _premium(snap, series)
    rows = [r for r in (r_usd, r_p2p, r_prem, _link(snap, hist, ch_intl, ch_p2p), _usdt(snap)) if r]
    worst = max((LEVEL_ORDER[r["level"]] for r in rows), default=0)
    headline = {0: "Thị trường bình thường", 1: "Có điểm đáng chú ý", 2: "Có tín hiệu bất thường"}[worst]
    flagged = [r["tag"] for r in rows if r["level"] != "ok"]
    if flagged:
        headline += ": " + ", ".join(flagged)
    return {"headline": headline, "level": {0: "ok", 1: "watch", 2: "alert"}[worst], "rows": rows,
            "premium": prem, "fresh": _fresh(snap, now), "band_pct": band,
            "note": "Viết tự động theo quy tắc từ số liệu trên web; không phải dự báo hay khuyến nghị giao dịch."}
