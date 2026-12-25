"""Bản tin trong ngày: viết thành câu từ số liệu đã thu thập, theo quy tắc, không dùng AI.

Tiêu đề không theo một khuôn cố định. Mỗi lần chạy, từng mảng (crypto, tỷ giá, chợ đen, vàng,
tâm lý, dòng tiền, lịch Fed…) đưa ra một "câu chuyện" kèm điểm bất thường. Tiêu đề lấy câu chuyện
điểm cao nhất, ghép thêm một câu chuyện thuộc mảng khác. Mảng vừa dẫn tiêu đề mấy hôm trước bị trừ
điểm, và mỗi câu chuyện có vài cách viết đổi theo ngày, nên hai ngày liền nhau hiếm khi giống nhau.
"""
from __future__ import annotations

import datetime as dt

COINS = ("BTC", "ETH", "SOL", "XRP", "BNB")
REGIME_VI = {
    "Risk-on": ("Ưa rủi ro", "Dòng tiền đang nghiêng về tài sản rủi ro."),
    "Risk-off": ("Né rủi ro", "Dòng tiền đang rời tài sản rủi ro."),
    "Neutral": ("Trung tính", "Chưa có xu hướng rõ."),
    "High Volatility": ("Biến động mạnh", "Giá dao động lớn hơn bình thường."),
    "Liquidity Stress": ("Căng thanh khoản", "Có dấu hiệu tiền stablecoin co lại hoặc USDT lệch giá."),
    "Không đủ dữ liệu": ("Chưa đủ dữ liệu", ""),
}
MAX_HEADLINE = 92  # dài hơn thì chỉ giữ câu dẫn
REPEAT_PENALTY = {1: 0.45, 2: 0.7, 3: 0.85}  # mảng đã dẫn tiêu đề 1, 2, 3 ngày trước


def n0(v: float) -> str:
    return f"{v:,.0f}".replace(",", ".")


def pct(v: float, sign: bool = True) -> str:
    return (f"{v:+.2f}" if sign else f"{v:.2f}").replace(".", ",") + "%"


def _p(v: float) -> str:
    """Phần trăm không dấu, bỏ số 0 thừa: 4,56% · 0,4% · 3%."""
    return f"{abs(v):.2f}".rstrip("0").rstrip(".").replace(".", ",") + "%"


def _m(snap: dict, key: str) -> dict:
    return snap.get("metrics", {}).get(key) or {}


def _v(snap: dict, key: str) -> float | None:
    return _m(snap, key).get("value")


def _crypto(snap: dict) -> tuple[list[tuple[str, float]], str | None]:
    moves = [(c, _m(snap, f"{c.lower()}_price").get("change_24h")) for c in COINS]
    moves = [(c, x) for c, x in moves if x is not None]
    btc = _v(snap, "btc_price")
    if not moves or btc is None:
        return [], None
    btc_ch = dict(moves).get("BTC")
    best, worst = max(moves, key=lambda x: x[1]), min(moves, key=lambda x: x[1])
    text = f"BTC {n0(btc)} USD ({pct(btc_ch)} trong 24 giờ)." if btc_ch is not None else f"BTC {n0(btc)} USD."
    text += f" Mạnh nhất {best[0]} {pct(best[1])}, yếu nhất {worst[0]} {pct(worst[1])}."
    return moves, text


def _fx_rows(snap: dict) -> list[dict]:
    bank, free = _v(snap, "usdvnd_vcb_sell"), _v(snap, "usdvnd_free_sell")
    mid = _v(snap, "usdtvnd_p2p_mid")
    rows = []
    if bank and free:
        d = free - bank
        side = "cao hơn" if d >= 0 else "thấp hơn"
        rows.append({"tag": "Đô la", "text": f"Vietcombank bán {n0(bank)}, chợ đen bán {n0(free)}: "
                                             f"{side} {n0(abs(d))} đồng ({pct(abs(d) / bank * 100, False)})."})
    elif bank:
        rows.append({"tag": "Đô la", "text": f"Vietcombank bán {n0(bank)} đồng."})
    if mid:
        parts = [f"Giá giữa trên các sàn P2P khoảng {n0(mid)} đồng"]
        if bank:
            parts.append(f"{pct((mid / bank - 1) * 100)} so với Vietcombank")
        if free:
            parts.append(f"{pct((mid / free - 1) * 100)} so với chợ đen")
        rows.append({"tag": "USDT", "text": ", ".join(parts) + "."})
    return rows


# --- Các câu chuyện ứng viên cho tiêu đề -------------------------------------------------------
# Mỗi câu chuyện: {"group", "score", "hooks": [câu giật ngắn…], "texts": [câu đầy đủ…]}.
# Câu đầy đủ viết thường ở đầu, trừ tên riêng, để ghép được vào giữa câu.
# Tít lớn là câu ngắn nêu đúng diễn biến, giọng trang trọng (người đọc là lãnh đạo): không dùng từ
# giật gân hay khẩu ngữ, không thêm nhận định ngoài số liệu.

def _story(group: str, score: float, hooks: list[str], *texts: str) -> dict:
    return {"group": group, "score": round(score, 3), "hooks": hooks, "texts": list(texts)}


def _btc_story(snap: dict) -> dict | None:
    price, ch = _v(snap, "btc_price"), _m(snap, "btc_price").get("change_24h")
    if price is None or ch is None:
        return None
    prev = price / (1 + ch / 100)
    step = 5000 if price >= 20000 else 1000
    crossed = int(price // step) - int(prev // step)
    if crossed > 0:
        lv = int(price // step) * step
        return _story("crypto", 1.7 + abs(ch) / 3, [f"Bitcoin vượt mốc {n0(lv)} USD", f"Bitcoin lấy lại mốc {n0(lv)} USD"],
                      f"Bitcoin vượt mốc {n0(lv)} USD", f"Bitcoin lấy lại mốc {n0(lv)} USD sau khi tăng {_p(ch)}")
    if crossed < 0:
        lv = int(prev // step) * step
        return _story("crypto", 1.7 + abs(ch) / 3, [f"Bitcoin xuống dưới {n0(lv)} USD", f"Bitcoin mất mốc {n0(lv)} USD"],
                      f"Bitcoin xuống dưới mốc {n0(lv)} USD", f"Bitcoin mất mốc {n0(lv)} USD sau khi giảm {_p(ch)}")
    if ch >= 1.5:
        hooks = ["Bitcoin tăng mạnh", f"Bitcoin tăng {_p(ch)}"] if ch >= 5 else ["Bitcoin tăng giá", "Bitcoin đi lên"]
        return _story("crypto", ch / 2, hooks,
                      f"Bitcoin tăng {_p(ch)}, lên {n0(price)} USD",
                      f"Bitcoin tăng {_p(ch)} trong 24 giờ",
                      f"Bitcoin tăng thêm {_p(ch)}, giao dịch quanh {n0(price)} USD")
    if ch <= -1.5:
        hooks = ["Bitcoin giảm mạnh", f"Bitcoin giảm {_p(ch)}"] if ch <= -5 else ["Bitcoin giảm giá", "Bitcoin đi xuống"]
        return _story("crypto", -ch / 2, hooks,
                      f"Bitcoin giảm {_p(ch)}, về {n0(price)} USD",
                      f"Bitcoin giảm {_p(ch)} trong 24 giờ",
                      f"Bitcoin hạ {_p(ch)}, giao dịch quanh {n0(price)} USD")
    return _story("crypto", 0.3, ["Bitcoin đi ngang", "Bitcoin ít biến động"],
                  f"Bitcoin đi ngang quanh {n0(price)} USD", f"Bitcoin ít biến động, quanh {n0(price)} USD")


def _breadth_story(moves: list[tuple[str, float]]) -> dict | None:
    if len(moves) < 3:
        return None
    n, up = len(moves), sum(1 for _, x in moves if x > 0)
    best, worst = max(moves, key=lambda x: x[1]), min(moves, key=lambda x: x[1])
    avg = sum(abs(x) for _, x in moves) / n
    if up == n:
        return _story("crypto", 0.7 + avg / 3, ["Crypto tăng trên diện rộng", "Crypto đồng loạt tăng"],
                      f"cả {n} đồng lớn cùng tăng, {best[0]} dẫn đầu với {_p(best[1])}",
                      f"toàn bộ {n} đồng lớn tăng giá, {best[0]} tăng mạnh nhất {_p(best[1])}",
                      "crypto tăng đồng loạt")
    if up == 0:
        return _story("crypto", 0.7 + avg / 3, ["Crypto giảm trên diện rộng", "Crypto đồng loạt giảm"],
                      f"cả {n} đồng lớn cùng giảm, {worst[0]} giảm nhiều nhất {_p(worst[1])}",
                      f"toàn bộ {n} đồng lớn giảm giá, {worst[0]} giảm mạnh nhất {_p(worst[1])}",
                      "crypto giảm đồng loạt")
    return _story("crypto", 0.45 + (best[1] - worst[1]) / 5, ["Crypto diễn biến trái chiều", "Crypto phân hoá"],
                  f"crypto phân hoá: {best[0]} tăng {_p(best[1])}, {worst[0]} giảm {_p(worst[1])}",
                  f"{best[0]} tăng {_p(best[1])} trong khi {worst[0]} giảm {_p(worst[1])}",
                  "crypto phân hoá")


def _gap_story(snap: dict) -> dict | None:
    bank, free = _v(snap, "usdvnd_vcb_sell"), _v(snap, "usdvnd_free_sell")
    if not bank or not free:
        return None
    d = free - bank
    side = "cao hơn" if d >= 0 else "thấp hơn"
    base_hooks = ["Đô chợ đen cao hơn ngân hàng", "Chợ đen cao hơn giá ngân hàng"] if d >= 0 else \
                 ["Đô chợ đen thấp hơn ngân hàng", "Chợ đen thấp hơn giá ngân hàng"]
    base = [f"đô chợ đen {side} ngân hàng {n0(abs(d))} đồng",
            f"đô chợ đen bán {side} Vietcombank {n0(abs(d))} đồng"]
    mb, mf = _m(snap, "usdvnd_vcb_sell"), _m(snap, "usdvnd_free_sell")
    db, df = mb.get("change_24h"), mf.get("change_24h")
    if db is None or df is None or mb.get("change_unit") != "đ" or mf.get("change_unit") != "đ":
        return _story("gap", 0.35 + abs(d) / 400, base_hooks, *base)
    d_prev = (free - df) - (bank - db)
    if d_prev * d < 0 and abs(d) >= 20:
        if d < 0:
            return _story("gap", 1.8, ["Đô chợ đen thấp hơn ngân hàng", "Chợ đen xuống dưới giá ngân hàng"],
                          f"đô chợ đen chuyển sang thấp hơn ngân hàng {n0(-d)} đồng",
                          f"đô chợ đen xuống dưới giá ngân hàng {n0(-d)} đồng")
        return _story("gap", 1.8, ["Đô chợ đen trở lại cao hơn ngân hàng", "Chợ đen vượt lại giá ngân hàng"],
                      f"đô chợ đen vượt lại giá ngân hàng {n0(d)} đồng",
                      f"đô chợ đen trở lại cao hơn ngân hàng {n0(d)} đồng")
    delta = abs(d) - abs(d_prev)
    if delta >= 50:
        return _story("gap", 0.55 + delta / 80 + abs(d) / 400, ["Chênh lệch chợ đen nới rộng", "Khoảng cách chợ đen và ngân hàng nới rộng"],
                      f"chênh lệch đô chợ đen với ngân hàng nới lên {n0(abs(d))} đồng",
                      f"đô chợ đen {side} ngân hàng {n0(abs(d))} đồng, nới thêm {n0(delta)} đồng",
                      f"khoảng cách đô chợ đen và Vietcombank nới rộng, lên {n0(abs(d))} đồng")
    if delta <= -50:
        return _story("gap", 0.55 - delta / 80 + abs(d) / 400, ["Chênh lệch chợ đen thu hẹp", "Khoảng cách chợ đen và ngân hàng thu hẹp"],
                      f"chênh lệch đô chợ đen với ngân hàng thu hẹp còn {n0(abs(d))} đồng",
                      f"đô chợ đen chỉ còn {side} ngân hàng {n0(abs(d))} đồng",
                      f"khoảng cách đô chợ đen và Vietcombank thu hẹp, còn {n0(abs(d))} đồng")
    return _story("gap", 0.35 + abs(d) / 400, base_hooks, *base)


def _bank_story(snap: dict) -> dict | None:
    m = _m(snap, "usdvnd_vcb_sell")
    v, d = m.get("value"), m.get("change_24h")
    if not v or d is None or m.get("change_unit") != "đ" or abs(d) < 40:
        return None
    if d > 0:
        return _story("fx", d / 60, ["Đô ngân hàng tăng giá", "Ngân hàng nâng giá đô"],
                      f"Vietcombank nâng giá bán đô {n0(d)} đồng, lên {n0(v)}",
                      f"giá đô ngân hàng tăng {n0(d)} đồng, lên {n0(v)}")
    return _story("fx", -d / 60, ["Đô ngân hàng hạ giá", "Ngân hàng hạ giá đô"],
                  f"Vietcombank hạ giá bán đô {n0(-d)} đồng, còn {n0(v)}",
                  f"giá đô ngân hàng giảm {n0(-d)} đồng, về {n0(v)}")


def _intl_story(snap: dict) -> dict | None:
    # Lấy đúng mức thay đổi ở bảng liên thị trường để tiêu đề khớp với bảng và cảnh báo trên trang
    rows = ((snap.get("tables") or {}).get("cross_market") or {}).get("usdvnd") or []
    row = next((r for r in rows if r.get("key") == "usdvnd_market"), None)
    ch = (((row or {}).get("ch") or {}).get("1d") or {}).get("pct")
    v = (row or {}).get("value")
    if not v or ch is None or abs(ch) < 0.2:
        return None
    if ch > 0:
        return _story("fx", ch / 0.25, ["Tỷ giá quốc tế tăng", "Tỷ giá quốc tế đi lên"],
                      f"USD/VND quốc tế tăng {_p(ch)}, lên {n0(v)}",
                      f"tỷ giá quốc tế tăng {_p(ch)}, lên {n0(v)} đồng")
    return _story("fx", -ch / 0.25, ["Tỷ giá quốc tế giảm", "Tỷ giá quốc tế đi xuống"],
                  f"USD/VND quốc tế giảm {_p(ch)}, về {n0(v)}",
                  f"tỷ giá quốc tế giảm {_p(ch)}, còn {n0(v)} đồng")


def _mood_story(snap: dict) -> dict | None:
    m = _m(snap, "fear_greed")
    v, d = m.get("value"), m.get("change_24h")
    if v is None:
        return None
    if v <= 20:
        return _story("mood", 0.8 + (20 - v) / 25, ["Tâm lý thị trường rất sợ hãi", "Chỉ số tâm lý ở vùng rất sợ hãi"],
                      f"tâm lý thị trường crypto ở vùng rất sợ hãi ({n0(v)}/100)",
                      f"chỉ số sợ hãi và tham lam chỉ còn {n0(v)}/100",
                      f"nhà đầu tư crypto rất sợ hãi, chỉ số tâm lý {n0(v)}/100")
    if v >= 80:
        return _story("mood", 0.8 + (v - 80) / 25, ["Tâm lý thị trường rất tham lam", "Chỉ số tâm lý ở vùng rất tham lam"],
                      f"tâm lý thị trường crypto ở vùng rất tham lam ({n0(v)}/100)",
                      f"chỉ số sợ hãi và tham lam lên {n0(v)}/100")
    if d is not None and abs(d) >= 8:
        word, to = ("cải thiện", "lên") if d > 0 else ("xấu đi", "xuống")
        hooks = ["Tâm lý thị trường cải thiện"] if d > 0 else ["Tâm lý thị trường xấu đi"]
        return _story("mood", abs(d) / 8, hooks, f"tâm lý crypto {word} {n0(abs(d))} điểm, {to} {n0(v)}/100")
    return None


def _commodity_story(snap: dict, key: str, group: str, name: str, short: str, unit: str, floor: float) -> dict | None:
    m = _m(snap, key)
    v, ch = m.get("value"), m.get("change_24h")
    if v is None or ch is None or abs(ch) < floor:
        return None
    price = n0(v) if v >= 1000 else f"{v:.2f}".replace(".", ",")
    big = abs(ch) >= floor * 2.5
    if ch > 0:
        return _story(group, ch / floor, [f"{short} tăng mạnh" if big else f"{short} đi lên", f"{short} tăng {_p(ch)}"],
                      f"{name} tăng {_p(ch)}, lên {price} {unit}", f"{name} tăng {_p(ch)} trong phiên")
    return _story(group, -ch / floor, [f"{short} giảm mạnh" if big else f"{short} đi xuống", f"{short} giảm {_p(ch)}"],
                  f"{name} giảm {_p(ch)}, về {price} {unit}", f"{name} giảm {_p(ch)} trong phiên")


def _flow_story(snap: dict) -> dict | None:
    ch = _m(snap, "stablecoin_supply_total").get("change_7d")
    if ch is None or abs(ch) < 0.4:
        return None
    if ch > 0:
        return _story("flow", ch / 0.6, ["Dòng tiền vào crypto tăng", "Dòng tiền quay lại crypto"],
                      f"tổng cung stablecoin tăng {_p(ch)} trong 7 ngày, dòng tiền vào crypto",
                      f"dòng tiền vào crypto: tổng cung stablecoin tăng {_p(ch)} trong tuần")
    return _story("flow", -ch / 0.6, ["Dòng tiền rút khỏi crypto", "Dòng tiền rời crypto"],
                  f"tổng cung stablecoin giảm {_p(ch)} trong 7 ngày, dòng tiền rút khỏi crypto",
                  f"dòng tiền rút khỏi crypto: tổng cung stablecoin giảm {_p(ch)} trong tuần")


def _fomc_story(days: int | None) -> dict | None:
    if days is None or not 0 <= days <= 3:
        return None
    if days == 0:
        return _story("fomc", 2.5, ["Fed công bố lãi suất hôm nay", "Hôm nay Fed quyết định lãi suất"],
                      "hôm nay Fed công bố quyết định lãi suất")
    return _story("fomc", 1.9 - days * 0.4, [f"Còn {days} ngày tới quyết định của Fed", "Thị trường chờ quyết định của Fed"],
                  f"còn {days} ngày đến quyết định lãi suất của Fed",
                  f"Fed kết thúc họp sau {days} ngày nữa")


def stories(snap: dict, today: dt.date, hist: dict[int, dict] | None = None) -> list[dict]:
    moves, _ = _crypto(snap)
    fomc_next = ((snap.get("tables") or {}).get("fomc") or {}).get("next")
    days = (dt.date.fromisoformat(fomc_next["end"]) - today).days if fomc_next else None
    found = [
        _btc_story(snap), _breadth_story(moves), _gap_story(snap), _bank_story(snap), _intl_story(snap),
        _mood_story(snap), _flow_story(snap), _fomc_story(days),
        _commodity_story(snap, "xauusd", "gold", "vàng thế giới", "Vàng", "USD/oz", 0.8),
        _commodity_story(snap, "brent", "oil", "dầu Brent", "Dầu Brent", "USD/thùng", 2.0),
        _commodity_story(snap, "dxy", "dxy", "chỉ số đô la DXY", "Đô la Mỹ", "điểm", 0.5),
    ]
    return [s for s in found if s]


def _pick(story: dict, today: dt.date, field: str = "texts") -> str:
    """Chọn cách viết theo ngày: cùng một ngày thì ổn định, sang ngày khác thì đổi."""
    seed = today.toordinal() + sum(map(ord, story["group"]))
    return story[field][seed % len(story[field])]


def _cap(s: str) -> str:
    return s[0].upper() + s[1:]


def headline(snap: dict, today: dt.date, hist: dict[int, dict] | None = None) -> tuple[str, str | None, str | None]:
    """Trả về (tiêu đề đầy đủ, mảng dẫn tiêu đề, câu giật ngắn làm tít lớn)."""
    found = stories(snap, today, hist)
    if not found:
        return "Bản tin thị trường", None, None
    recent = {d: (((hist or {}).get(d) or {}).get("tables") or {}).get("digest", {}).get("lead") for d in REPEAT_PENALTY}

    def weight(s: dict) -> float:
        w = s["score"]
        for d, k in REPEAT_PENALTY.items():
            if recent.get(d) == s["group"]:
                w *= k
        return w

    ranked = sorted(found, key=weight, reverse=True)
    lead = ranked[0]
    first = _pick(lead, today)
    second = next((s for s in ranked[1:] if s["group"] != lead["group"]), None)
    if second:
        tail = _pick(second, today)
        joined = f"{first}{'; ' if any(c in first + tail for c in ',:') else ', '}{tail}"
        if len(joined) <= MAX_HEADLINE:
            return _cap(joined), lead["group"], _pick(lead, today, "hooks")
    return _cap(first), lead["group"], _pick(lead, today, "hooks")


def build(snap: dict, today: dt.date, hist: dict[int, dict] | None = None) -> dict:
    tables = snap.get("tables", {})
    _, crypto_text = _crypto(snap)
    bullets = _fx_rows(snap)
    if crypto_text:
        bullets.append({"tag": "Crypto", "text": crypto_text})

    supply = _m(snap, "stablecoin_supply_total").get("change_7d")
    if supply is not None:
        flow = "tiền đang chảy vào thị trường crypto" if supply > 0 else "tiền đang rút khỏi thị trường crypto"
        bullets.append({"tag": "Dòng tiền", "text": f"Tổng cung stablecoin {pct(supply)} trong 7 ngày: {flow}."})

    fomc_next = (tables.get("fomc") or {}).get("next")
    if fomc_next:
        days = (dt.date.fromisoformat(fomc_next["end"]) - today).days
        if 0 <= days <= 14:
            bullets.append({"tag": "Lịch", "text": f"Còn {days} ngày đến kết quả họp FOMC "
                                                   f"({fomc_next['end'][8:]}/{fomc_next['end'][5:7]})."})

    head, lead, hook = headline(snap, today, hist)
    label = (snap.get("regime") or {}).get("label", "")
    vi, why = REGIME_VI.get(label, (label, ""))
    return {"headline": head, "lead": lead, "hook": hook, "bullets": bullets, "regime_vi": vi, "regime_why": why}
