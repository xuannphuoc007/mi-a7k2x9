"""Tệp dữ liệu gọn cho bản xem nhanh và widget màn hình chính.

latest.json nặng vài trăm KB vì chứa chuỗi và nến cho biểu đồ. Bản xem nhanh (public/widget/) và
widget Scriptable trên iPhone chỉ cần vài con số, nên pipeline ghi thêm widget.json khoảng 1–2 KB:
số đã định dạng sẵn kiểu Việt Nam để phía hiển thị không phải tự định dạng.
"""
from __future__ import annotations

from .digest import REGIME_VI, n0

SCHEMA = 1


def _dec(v: float, digits: int = 2) -> str:
    return f"{v:,.{digits}f}".replace(",", "\x00").replace(".", ",").replace("\x00", ".")


def _pct(v: float | None) -> str | None:
    if v is None:
        return None
    sign = "+" if v > 0.004 else "−" if v < -0.004 else ""
    return f"{sign}{_dec(abs(v))}%"


def mood_label(v: float) -> str:
    """Nhãn của chỉ số sợ hãi – tham lam, cùng ngưỡng với trang Hôm nay."""
    if v < 25:
        return "Rất sợ hãi"
    if v < 45:
        return "Sợ hãi"
    if v <= 55:
        return "Trung tính"
    if v <= 75:
        return "Tham lam"
    return "Rất tham lam"


def _vnd_item(snap: dict, key: str, metric: str, label: str, short: str) -> dict | None:
    """Giá tính bằng đồng: mức đổi 1 ngày lấy từ bảng liên thị trường để khớp với trang chính."""
    cm = (snap.get("tables") or {}).get("cross_market") or {}
    rows = list(cm.get("usdvnd") or []) + list((cm.get("usdt") or {}).get("summary") or [])
    row = next((r for r in rows if r.get("key") == metric), None)
    m = (snap.get("metrics") or {}).get(metric) or {}
    value = (row or {}).get("value", m.get("value"))
    if value is None:
        return None
    ch = (((row or {}).get("ch") or {}).get("1d") or {}).get("pct")
    d = m.get("change_24h")
    if ch is None and d is not None and m.get("change_unit") == "đ" and value - d:
        ch = d / (value - d) * 100
    return {"key": key, "label": label, "short": short, "text": n0(value),
            "ch": None if ch is None else round(ch, 2), "ch_text": _pct(ch)}


def _pct_item(snap: dict, key: str, metric: str, label: str, short: str, digits: int | None = None) -> dict | None:
    m = (snap.get("metrics") or {}).get(metric) or {}
    v, ch = m.get("value"), m.get("change_24h")
    if v is None:
        return None
    text = n0(v) if (digits == 0 or (digits is None and v >= 1000)) else _dec(v, 2 if digits is None else digits)
    return {"key": key, "label": label, "short": short, "text": text,
            "ch": None if ch is None else round(ch, 2), "ch_text": _pct(ch)}


def build(snap: dict) -> dict:
    tables = snap.get("tables") or {}
    dg = tables.get("digest") or {}
    m = snap.get("metrics") or {}
    items = [
        # (khoá, chỉ số, nhãn đầy đủ cho trang xem nhanh, nhãn ngắn cho ô widget hẹp)
        _vnd_item(snap, "usdvnd", "usdvnd_market", "USD/VND quốc tế", "USD/VND"),
        _vnd_item(snap, "vcb", "usdvnd_vcb_sell", "Vietcombank bán", "VCB bán"),
        _vnd_item(snap, "free", "usdvnd_free_sell", "Chợ đen bán", "Chợ đen"),
        _vnd_item(snap, "usdt", "usdtvnd_p2p_mid", "USDT/VND", "USDT"),
        _pct_item(snap, "btc", "btc_price", "Bitcoin", "BTC"),
        _pct_item(snap, "eth", "eth_price", "Ethereum", "ETH"),
        _pct_item(snap, "gold", "xauusd", "Vàng (USD/oz)", "Vàng", 0),
    ]
    bank, free = (m.get("usdvnd_vcb_sell") or {}).get("value"), (m.get("usdvnd_free_sell") or {}).get("value")
    fng = (m.get("fear_greed") or {}).get("value")
    label = (snap.get("regime") or {}).get("label", "")
    return {
        "v": SCHEMA,
        "date": snap.get("date"),
        "updated": snap.get("generated_at"),
        "hook": dg.get("hook") or dg.get("headline") or "Bản tin thị trường",
        "headline": dg.get("headline"),
        "regime": REGIME_VI.get(label, (label, ""))[0] or None,
        "mood": None if fng is None else {"value": round(fng), "label": mood_label(fng)},
        "gap": None if not bank or not free else round(free - bank),
        "items": [i for i in items if i],
    }
