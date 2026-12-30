"""Add the shared crypto-catalogue menu to every explainer site already built into public/.

Run from the repo root after copying a rebuilt site into public/<name>/:
    python scripts/inject_catalog.py
Idempotent: pages that already load catalog.js are left alone.
"""
from pathlib import Path

TAG = '<script src="/mi-a7k2x9/catalog/catalog.js" defer></script>'
SITES = ["btc", "eth", "bnb", "sol", "sol-v2", "sol-v3", "xrp", "usdt", "usdc", "usdc-v2", "link", "link-v2", "link-v3", "tron", "hyperliquid", "sui", "near", "ton", "mtgox", "luna", "ftx", "bybit", "binance-hack", "stablecoin-storms", "trump", "quantum", "strategy"]

def main() -> None:
    root = Path(__file__).resolve().parents[1] / "public"
    changed = 0
    for site in SITES:
        for page in (root / site).rglob("*.html"):
            html = page.read_text(encoding="utf-8")
            if "catalog/catalog.js" in html or "</body>" not in html:
                continue
            page.write_text(html.replace("</body>", TAG + "</body>", 1), encoding="utf-8")
            changed += 1
    print(f"catalog menu added to {changed} page(s)")

if __name__ == "__main__":
    main()
