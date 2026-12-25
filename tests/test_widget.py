"""Tệp widget.json: số định dạng sẵn kiểu Việt Nam, bỏ mục không có dữ liệu."""
from scripts.analyzers import widget


def test_formats_numbers_the_vietnamese_way():
    snap = {
        "date": "2026-12-25", "generated_at": "2026-12-25T12:53:00+07:00",
        "metrics": {
            "usdvnd_vcb_sell": {"value": 26080, "change_24h": -70, "change_unit": "đ"},
            "usdvnd_free_sell": {"value": 26290, "change_24h": -90, "change_unit": "đ"},
            "btc_price": {"value": 49722.4, "change_24h": 4.5644},
            "eth_price": {"value": 157.5, "change_24h": -2.0},
            "fear_greed": {"value": 15},
        },
        "tables": {
            "digest": {"hook": "Tỷ giá quốc tế đi xuống", "headline": "Tỷ giá quốc tế giảm 0,45%"},
            "cross_market": {"usdvnd": [{"key": "usdvnd_market", "value": 25892.5, "ch": {"1d": {"pct": -0.4517}}}]},
        },
        "regime": {"label": "Neutral"},
    }
    w = widget.build(snap)
    by = {i["key"]: i for i in w["items"]}
    assert by["usdvnd"]["text"] == "25.892" and by["usdvnd"]["ch_text"] == "−0,45%"
    assert by["vcb"]["text"] == "26.080" and by["vcb"]["ch_text"] == "−0,27%"   # quy từ −70 đồng
    assert by["btc"]["text"] == "49.722" and by["btc"]["ch_text"] == "+4,56%"
    assert by["eth"]["text"] == "157,50"
    assert "usdt" not in by and "gold" not in by          # không có số thì không có mục
    assert w["gap"] == 210 and w["regime"] == "Trung tính"
    assert w["mood"] == {"value": 15, "label": "Rất sợ hãi"}
    assert w["hook"] == "Tỷ giá quốc tế đi xuống"


def test_empty_snapshot_still_builds():
    w = widget.build({"metrics": {}, "tables": {}})
    assert w["items"] == [] and w["mood"] is None and w["gap"] is None and w["hook"] == "Bản tin thị trường"
