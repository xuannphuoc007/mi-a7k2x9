import datetime as dt

from scripts.analyzers import market_view as mv

T = dt.date(2026, 11, 30)
NOW = dt.datetime(2026, 11, 30, 15, 0, tzinfo=dt.timezone(dt.timedelta(hours=7)))


def _ts(d):
    return int(dt.datetime.fromisoformat(d).replace(tzinfo=dt.timezone.utc).timestamp())


def _snap(mid=26321.0, intl=25851.5, free=26290.0, dev=-0.08):
    m = lambda v: {"value": v, "timestamp": "2026-11-30T15:05:00+07:00"}  # noqa: E731
    closes = {"2026-11-%02d" % d: 25836.5 for d in range(3, 28)}
    return {"metrics": {"usdvnd_market": m(intl), "usdtvnd_p2p_mid": m(mid), "usdtvnd_p2p_bid": m(mid - 40),
                        "usdtvnd_p2p_ask": m(mid + 40), "usdvnd_free_sell": m(free), "usdvnd_vcb_sell": m(26030.0),
                        "usdt_peg_dev": m(dev), "usdt_price": m(0.9992)},
            "candles": {"usdvnd_market": {"1d": [{"time": _ts(d), "close": c} for d, c in closes.items()]}}}


def _hist(n=20, mid=26400.0, step=0.1):
    out = {}
    for i in range(1, n + 1):
        d = (T - dt.timedelta(days=i)).isoformat()
        v = mid * (1 + (step if i % 2 else -step) / 100)
        out[i] = {"date": d, "metrics": {"usdtvnd_p2p_mid": {"value": v}, "usdvnd_free_sell": {"value": 26560.0}}}
    return out


def test_rows_and_levels():
    r = mv.build(_snap(), _hist(), T, NOW)
    by = {x["key"]: x for x in r["rows"]}
    assert set(by) == {"usdvnd", "p2p", "premium", "link", "usdt"}
    assert by["usdvnd"]["level"] == "ok" and "27/11" in by["usdvnd"]["text"]          # +0,06%: trong biên
    assert by["p2p"]["level"] == "alert" and "lớn nhất" in by["p2p"]["text"]          # giảm ~0,4% > mọi phiên ±0,2%
    assert "thu hẹp" in by["link"]["text"] and "cùng giảm" in by["link"]["text"]
    assert by["usdt"]["level"] == "ok"
    assert r["level"] == "alert" and r["headline"].startswith("Có tín hiệu bất thường")
    assert r["premium"]["series"][-1][0] == "2026-11-30"


def test_usdvnd_band_breach_and_usdt_alert():
    r = mv.build(_snap(intl=25940.0, dev=-0.5), _hist(), T, NOW)       # +0,40% so với 25.836,5
    by = {x["key"]: x for x in r["rows"]}
    assert by["usdvnd"]["level"] == "alert" and "vượt biên" in by["usdvnd"]["text"]
    assert by["usdt"]["level"] == "alert"


def test_missing_data_is_skipped_not_invented():
    r = mv.build({"metrics": {}, "candles": {}}, {}, T, NOW)
    assert r["rows"] == [] and r["level"] == "ok"
    assert all(f["stale"] and f["as_of"] is None for f in r["fresh"])


def test_freshness():
    s = _snap()
    s["metrics"]["usdvnd_interbank"] = {"value": 25847, "timestamp": "2026-11-26T00:00:00+07:00"}
    f = {x["key"]: x for x in mv.build(s, _hist(), T, NOW)["fresh"]}
    assert f["usdvnd_interbank"]["stale"] and not f["usdvnd_market"]["stale"]
