#!/usr/bin/env python3
"""Sync data/portfolio.json -> dist/assets/js/data.js (single source of truth)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "portfolio.json"
DST = ROOT / "dist" / "assets" / "js" / "data.js"

data = json.loads(SRC.read_text(encoding="utf-8"))
DST.write_text(
    "/* Auto-synced from data/portfolio.json via scripts/sync_data.py */\n"
    "window.PORTFOLIO_DATA = "
    + json.dumps(data, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8",
)
print(f"Synced {SRC.relative_to(ROOT)} -> {DST.relative_to(ROOT)}")