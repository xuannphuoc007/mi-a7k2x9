"""Thị trường thế giới: các cặp tiền chính, vàng, dầu.

Giá hiện tại ưu tiên TradingView (endpoint scanner, không chính thức), lịch sử 1 năm và dự phòng từ
Yahoo Finance (cũng không chính thức). Mỗi mã lỗi riêng thì chỉ mã đó báo "chưa có dữ liệu".
Đây là giá tham chiếu để theo dõi xu hướng, không phải giá giao dịch.
"""
from __future__ import annotations

from ..common import missing, metric
from .vn_rates import SRC_TV, _change, _quote_with_history

YAHOO = "https://query1.finance.yahoo.com/v8/finance/chart/"
# key, nhãn, đơn vị, mã Yahoo, mã TradingView, khoảng giá hợp lệ, ghi chú
INSTRUMENTS = [
    ("eurusd", "EUR/USD", "USD", "EURUSD=X", "FX_IDC:EURUSD", (0.5, 2.0), None),
    ("usdjpy", "USD/JPY", "JPY", "JPY=X", "FX_IDC:USDJPY", (50, 300), None),
    ("gbpusd", "GBP/USD", "USD", "GBPUSD=X", "FX_IDC:GBPUSD", (0.5, 3.0), None),
    ("usdcnh", "USD/CNH", "CNH", "CNH=X", "FX_IDC:USDCNH", (5, 10), "Nhân dân tệ giao dịch ở nước ngoài"),
    ("usdsgd", "USD/SGD", "SGD", "SGD=X", "FX_IDC:USDSGD", (1, 2), None),
    ("xauusd", "Vàng thế giới", "USD/oz", "GC=F", "TVC:GOLD", (500, 20000),
     "Giá hiện tại từ TradingView (vàng giao ngay); lịch sử và dự phòng từ Yahoo là hợp đồng tương lai COMEX"),
    ("brent", "Dầu Brent", "USD/thùng", "BZ=F", "TVC:UKOIL", (5, 400), None),
    ("wti", "Dầu WTI", "USD/thùng", "CL=F", "TVC:USOIL", (5, 400), None),
]


def collect(ctx) -> dict:
    metrics, series, warnings = {}, {}, []
    for key, label, unit, ysym, tv, (lo, hi), note in INSTRUMENTS:
        try:
            price, ts, pts, from_tv = _quote_with_history(YAHOO + ysym, tv, lo, hi)
        except Exception as e:  # noqa: BLE001
            metrics[key] = missing(label, unit, f"TradingView {tv} / Yahoo {ysym}", "Chưa có dữ liệu: nguồn không trả giá")
            warnings.append(f"{label}: {e}"[:160])
            continue
        if not lo <= price <= hi:  # Yahoo không qua kiểm tra khoảng giá trong _quote_with_history
            metrics[key] = missing(label, unit, f"Yahoo {ysym}", f"Chưa có dữ liệu: giá {price} nằm ngoài khoảng hợp lệ")
            warnings.append(f"{label}: giá ngoài khoảng hợp lệ")
            continue
        src = f"{SRC_TV} {tv}" if from_tv else f"Yahoo Finance {ysym}"
        futures = ysym.endswith("=F")
        if futures:
            # Vàng/dầu: giá hiện tại có thể là giao ngay (TradingView) còn lịch sử là hợp đồng tương lai (Yahoo),
            # nên % thay đổi tính trên cùng chuỗi Yahoo để không so giao ngay với tương lai
            ch1 = (pts[-1][1] / pts[-2][1] - 1) * 100 if len(pts) >= 2 and pts[-2][1] else None
            ch7 = (pts[-1][1] / pts[-6][1] - 1) * 100 if len(pts) >= 6 and pts[-6][1] else None
            note = (note + ". " if note else "") + ("% thay đổi tính trên chuỗi hợp đồng tương lai gần nhất (Yahoo), "
                                                     "có thể nhảy vào ngày chuyển hợp đồng")
        else:
            ch1 = _change(price, pts)
            ch7 = (price / pts[-6][1] - 1) * 100 if len(pts) >= 6 and pts[-6][1] else None
        metrics[key] = metric(label, price, unit, src, ts, kind="mid", change_24h=ch1, change_7d=ch7,
                              note=note or "Giá tham chiếu, không phải giá giao dịch")
        if pts:
            series[key] = {"label": label, "unit": unit, "source": f"Yahoo Finance {ysym}", "points": pts}
    return {"metrics": metrics, "series": series, "warnings": warnings}
