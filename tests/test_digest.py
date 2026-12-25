"""Tiêu đề bản tin: đổi theo câu chuyện nổi bật trong ngày, không theo một khuôn cố định."""
import datetime as dt

from scripts.analyzers import digest

DAY = dt.date(2026, 12, 25)


def snap(btc=0.2, others=0.1, gold=0.0, bank_d=0, free_d=0, fng=50, intl=None):
    m = {
        "btc_price": {"value": 47200.0, "change_24h": btc},
        "usdvnd_vcb_sell": {"value": 26080, "change_24h": bank_d, "change_unit": "đ"},
        "usdvnd_free_sell": {"value": 26290, "change_24h": free_d, "change_unit": "đ"},
        "xauusd": {"value": 3636.5, "change_24h": gold},
        "fear_greed": {"value": fng, "change_24h": 0},
    }
    for c in ("eth", "sol", "xrp", "bnb"):
        m[f"{c}_price"] = {"value": 100.0, "change_24h": others}
    tables = {}
    if intl is not None:
        tables["cross_market"] = {"usdvnd": [{"key": "usdvnd_market", "value": 25892.5, "ch": {"1d": {"pct": intl}}}]}
    return {"metrics": m, "tables": tables}


def lead_of(group):
    return {"tables": {"digest": {"lead": group}}}


def test_lead_follows_the_biggest_story():
    assert digest.build(snap(btc=5.2, others=4.0), DAY)["lead"] == "crypto"
    gold = digest.build(snap(gold=2.4), DAY)
    assert gold["lead"] == "gold" and gold["headline"].startswith("Vàng thế giới")
    assert digest.build(snap(intl=-0.45), DAY)["lead"] == "fx"


def test_headline_is_not_one_fixed_template():
    heads = {digest.build(s, DAY)["headline"] for s in (
        snap(btc=5.2, others=4.0), snap(btc=-6.0, others=-3.0), snap(gold=2.4), snap(intl=-0.45), snap(fng=8))}
    assert len(heads) == 5
    assert all(len(h) <= digest.MAX_HEADLINE for h in heads)


def test_yesterdays_lead_is_penalised():
    s = snap(btc=2.4, others=2.0, gold=1.0)
    assert digest.build(s, DAY)["lead"] == "crypto"
    assert digest.build(s, DAY, {1: lead_of("crypto")})["lead"] != "crypto"


def test_wording_rotates_between_days_but_is_stable_within_a_day():
    s = snap(btc=3.0, others=2.0)
    heads = [digest.build(s, DAY + dt.timedelta(days=i))["headline"] for i in range(3)]
    assert len(set(heads)) > 1
    assert digest.build(s, DAY)["headline"] == digest.build(s, DAY)["headline"]


def test_fx_story_reuses_cross_market_change():
    head = digest.build(snap(intl=-0.45), DAY)["headline"]
    assert "0,45%" in head


def test_gap_flip_is_a_story():
    # Hôm qua chợ đen cao hơn ngân hàng 60 đồng, hôm nay thấp hơn 40 đồng
    s = snap(free_d=-100)
    s["metrics"]["usdvnd_free_sell"]["value"] = 26040
    res = digest.build(s, DAY)
    assert res["lead"] == "gap"
    assert "thấp hơn ngân hàng 40 đồng" in res["headline"] or "dưới giá ngân hàng 40 đồng" in res["headline"]


def test_no_data_falls_back():
    res = digest.build({"metrics": {}, "tables": {}}, DAY)
    assert res["headline"] == "Bản tin thị trường" and res["lead"] is None and res["hook"] is None


def test_hook_is_a_short_title_for_the_lead_story():
    up = digest.build(snap(btc=5.2, others=4.0), DAY)
    down = digest.build(snap(btc=-6.0, others=-3.0), DAY)
    gold = digest.build(snap(gold=2.4), DAY)
    assert up["hook"] != down["hook"] and gold["hook"].startswith("Vàng")
    assert all(len(r["hook"]) <= 40 for r in (up, down, gold))
    # Mốc tròn: 47.200 sau khi tăng 5,2% là vừa vượt 45.000
    assert "45.000 USD" in up["hook"]


def test_wording_stays_formal():
    # Người đọc là lãnh đạo: tít và tiêu đề không dùng từ giật gân, khẩu ngữ
    banned = ("đỏ lửa", "xanh rực", "lao dốc", "tăng vọt", "bứt phá", "thủng", "tụt", "tột độ", "nóng lên", "hạ nhiệt", "45K")
    cases = [snap(btc=b, others=o, gold=g, fng=f, intl=i, free_d=fd)
             for b, o in ((6.0, 4.0), (-6.0, -4.0), (2.0, -1.0), (0.1, 0.1))
             for g in (0.0, 2.5, -2.5) for f in (8, 50, 92) for i in (None, 0.5, -0.5) for fd in (0, 150, -150)]
    for c in cases:
        for day in (DAY, DAY + dt.timedelta(days=1), DAY + dt.timedelta(days=2)):
            res = digest.build(c, day)
            text = f"{res['hook']} {res['headline']}".lower()
            assert not any(w.lower() in text for w in banned), text
