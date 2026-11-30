import datetime as dt

from scripts.analyzers import cross_market as cm

T = dt.date(2026, 11, 30)


def _plat(ask, bid, da=1000.0, db=2000.0):
    return {"by_size": [{"size_vnd": 50_000_000, "ask": ask, "bid": bid, "mid": (ask + bid) / 2}],
            "depth_ask_usdt": da, "depth_bid_usdt": db, "timestamp": "2026-11-30T15:05:00+07:00"}


def _snap(mid=26321.0, ask=26361.0, bid=26281.0, vcb_sell=26030.0, vcb_buy=25650.0, intl=25851.5, binance_db=2000.0):
    m = lambda v: {"value": v, "unit": "VND", "source": "x", "timestamp": "2026-11-30T15:05:00+07:00"}  # noqa: E731
    return {
        "metrics": {"usdtvnd_p2p_mid": m(mid), "usdtvnd_p2p_ask": m(ask), "usdtvnd_p2p_bid": m(bid),
                    "usdvnd_vcb_sell": m(vcb_sell), "usdvnd_vcb_buy_transfer": m(vcb_buy), "usdvnd_market": m(intl)},
        "candles": {"usdvnd_market": {"1d": [{"time": int(dt.datetime(2026, 11, d, tzinfo=dt.timezone.utc).timestamp()),
                                              "close": 25800.0 + d} for d in range(1, 28)]}},
        "tables": {"p2p": {"config": {"reference_size_vnd": 50_000_000}, "platforms": {
            "binance": _plat(26323, 26282, db=binance_db), "okx": _plat(26356, 26296),
            "bybit": _plat(26367, 26216), "bitget": _plat(26397, 26280)}}},
    }


def _hist():
    out = {}
    for i in range(1, 31):
        d = (T - dt.timedelta(days=i)).isoformat()
        s = _snap(mid=26400.0 + i, ask=26440.0 + i, bid=26360.0 + i)
        s["date"] = d
        out[i] = s
    return out


def test_formulas_and_sides():
    r = cm.build(_snap(), _hist(), T)
    cross = {x["key"]: x for x in r["cross"]}
    assert abs(cross["premium_ref"]["value"] - (26321 / 25851.5 - 1) * 100) < 1e-6
    assert abs(cross["premium_buy"]["value"] - (26361 / 26030 - 1) * 100) < 1e-6      # mua USDT so với ngân hàng BÁN
    assert abs(cross["premium_sell"]["value"] - (26281 / 25650 - 1) * 100) < 1e-6     # bán USDT so với ngân hàng MUA
    assert cross["gap"]["value"] == 26321 - 25851.5
    assert cross["spread"]["value"] == 80
    assert r["usdt"]["best_buy"] == {"exchange": "Binance", "price": 26323}
    assert r["usdt"]["best_sell"] == {"exchange": "OKX", "price": 26296}


def test_changes_use_history():
    r = cm.build(_snap(), _hist(), T)
    mid = next(x for x in r["usdt"]["summary"] if x["key"] == "usdtvnd_p2p_mid")
    assert abs(mid["ch"]["1d"]["pct"] - (26321 / 26401 - 1) * 100) < 1e-6
    assert mid["ch"]["30d"]["since"] == (T - dt.timedelta(days=30)).isoformat()
    usd = r["usdvnd"][0]
    assert usd["key"] == "usdvnd_market" and usd["ch"]["1d"]["since"] == "2026-11-27"


def test_outlier_depth_excluded():
    r = cm.build(_snap(binance_db=60_000_000.0), _hist(), T)
    liq = next(x for x in r["cross"] if x["key"] == "liquidity")
    assert liq["excluded"] == ["Binance"] and liq["value"] == 3 * 1000 + 3 * 2000


def test_no_data_no_numbers():
    r = cm.build({"metrics": {}, "tables": {}, "candles": {}}, {}, T)
    assert r["usdvnd"] == [] and r["cross"] == [] and r["usdt"]["exchanges"] == []


def test_global_markets(monkeypatch):
    from scripts.collectors import global_mkts as gm
    pts = [[1_700_000_000 + i * 86400, 1.10 + i * 0.001] for i in range(10)]

    def fake(url, tv, lo, hi):
        if "EURUSD" in url:
            return 1.12, "2026-11-30T15:00:00+07:00", pts, "TradingView"
        if "JPY" in url:
            return 25705.0, "2026-11-30T15:00:00+07:00", [], None      # Yahoo trả sai mã: ngoài khoảng
        raise RuntimeError("không có giá")
    monkeypatch.setattr(gm, "_quote_with_history", fake)
    r = gm.collect({})
    m = r["metrics"]
    assert m["eurusd"]["value"] == 1.12 and m["eurusd"]["change_7d"] is not None and "eurusd" in r["series"]
    assert m["usdjpy"]["value"] is None and m["brent"]["value"] is None and r["warnings"]
