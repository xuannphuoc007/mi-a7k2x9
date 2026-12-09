"""Fetch visit statistics from GoatCounter and write visits.json for the admin page.

Reads GOATCOUNTER_CODE (the site code, e.g. "mi-a7k2x9") and GOATCOUNTER_TOKEN (API key with "Read statistics").
Writes the same shape the admin page builds when it reads the API directly:
  { generated, start, end, pages: [{path, title, event, count, daily: {YYYY-MM-DD: n}}],
    total: {YYYY-MM-DD: n}, refs, systems, browsers, locations, sizes: [{name, count}] }
Usage: python scripts/stats_sync.py OUT_FILE
"""
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

DAYS = 120


def main(out):
    code = os.environ.get("GOATCOUNTER_CODE", "").strip()
    token = os.environ.get("GOATCOUNTER_TOKEN", "").strip()
    if not code or not token:
        print("GOATCOUNTER_CODE / GOATCOUNTER_TOKEN not set; nothing to do")
        return 1
    base = f"https://{code}.goatcounter.com/api/v0"
    end = datetime.now(timezone.utc).replace(microsecond=0)
    start = (end - timedelta(days=DAYS)).replace(hour=0, minute=0, second=0)
    rng = {"start": start.strftime("%Y-%m-%dT%H:%M:%SZ"), "end": end.strftime("%Y-%m-%dT%H:%M:%SZ")}

    def get(path, params):
        url = base + path + "?" + urllib.parse.urlencode(params, doseq=True)
        req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
        for attempt in range(5):
            try:
                with urllib.request.urlopen(req, timeout=60) as r:
                    return json.load(r)
            except urllib.error.HTTPError as e:
                if e.code == 429:  # 4 requests a second
                    time.sleep(2 + attempt)
                    continue
                raise
        raise RuntimeError("rate limited: " + path)

    hits, seen = [], []
    while True:
        j = get("/stats/hits", {**rng, "limit": 100, "daily": "true", "group": "day", "exclude_paths": seen})
        hits.extend(j.get("hits") or [])
        seen = [h["path_id"] for h in hits]
        if not j.get("more") or len(hits) >= 1000:
            break
        time.sleep(0.3)

    total, pages = {}, []
    for h in hits:
        daily = {}
        for s in h.get("stats") or []:
            if s.get("daily"):
                daily[s["day"]] = s["daily"]
                if not h.get("event"):
                    total[s["day"]] = total.get(s["day"], 0) + s["daily"]
        pages.append({"path": h["path"], "title": h.get("title", ""), "event": bool(h.get("event")), "count": h.get("count", 0), "daily": daily})

    def cat(name):
        time.sleep(0.3)
        try:
            j = get(f"/stats/{name}", {**rng, "limit": 20})
        except Exception as e:  # one missing list should not stop the rest
            print("skip", name, e)
            return []
        return [{"name": s.get("name") or "(không rõ)", "count": s.get("count", 0)} for s in j.get("stats") or []]

    data = {
        "generated": end.isoformat(),
        "start": start.date().isoformat(),
        "end": end.date().isoformat(),
        "pages": pages,
        "total": total,
        "refs": cat("toprefs"),
        "systems": cat("systems"),
        "browsers": cat("browsers"),
        "locations": cat("locations"),
        "sizes": cat("sizes"),
    }
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    print(f"wrote {out}: {len(pages)} paths, {sum(total.values())} views")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "visits.json"))
