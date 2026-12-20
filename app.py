#!/usr/bin/env python3
"""
Dias Ery Baswendro — Geospatial & Data Portfolio
Flask Backend Server (serves compiled `dist/` bundle + REST API endpoints).

Deploy Options:
1. Local / VPS / Render / Railway: `python app.py` or `gunicorn app:app`
2. Cloudflare Pages (Zero-server): upload `dist/` (+ optional `functions/api/*`)
"""
from __future__ import annotations

import json
import os
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

try:
    from flask_cors import CORS
    HAS_CORS = True
except ImportError:
    HAS_CORS = False

BASE_DIR = Path(__file__).resolve().parent
DIST_DIR = BASE_DIR / "dist"
DATA_FILE = BASE_DIR / "data" / "portfolio.json"
INSTANCE_DIR = BASE_DIR / "instance"
INQUIRY_LOG = INSTANCE_DIR / "inquiries.jsonl"

app = Flask(__name__, static_folder=str(DIST_DIR), static_url_path="")
app.config["JSON_AS_ASCII"] = False
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024  # 64 KB safety limit

if HAS_CORS:
    CORS(app, resources={r"/api/*": {"origins": "*"}})


def load_portfolio() -> dict:
    with DATA_FILE.open("r", encoding="utf-8") as fh:
        return json.load(fh)


@app.after_request
def apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


@app.route("/api/health", methods=["GET"])
def api_health():
    return jsonify({
        "status": "ok",
        "service": "dias-baswendro-portfolio-flask",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    })


@app.route("/api/portfolio", methods=["GET"])
def api_portfolio():
    data = load_portfolio()
    lang = request.args.get("lang", "").lower()
    if lang in ("id", "en"):
        return jsonify({
            "meta": data["meta"],
            "organizations": data["organizations"],
            "careerMapLocations": data["careerMapLocations"],
            "content": data["content"][lang],
            "lang": lang,
        })
    return jsonify(data)


@app.route("/api/timeline", methods=["GET"])
def api_timeline():
    data = load_portfolio()
    order = request.args.get("order", "asc").lower()
    items = list(data["careerMapLocations"])
    items.sort(key=lambda x: x["order"], reverse=(order == "desc"))
    return jsonify({
        "order": "oldest-to-newest" if order != "desc" else "newest-to-oldest",
        "count": len(items),
        "locations": items,
    })


@app.route("/api/projects", methods=["GET"])
def api_projects():
    data = load_portfolio()
    lang = request.args.get("lang", "id").lower()
    if lang not in ("id", "en"):
        lang = "id"
    category = request.args.get("category", "").strip()
    projects = data["content"][lang]["projects"]
    if category and category.lower() not in ("semua", "all"):
        projects = [p for p in projects if p["category"].lower() == category.lower()]
    return jsonify({"lang": lang, "count": len(projects), "projects": projects})


@app.route("/api/contact", methods=["POST"])
def api_contact():
    payload = request.get_json(silent=True) or {}
    name = str(payload.get("name", "")).strip()[:120]
    email = str(payload.get("email", "")).strip()[:160]
    subject = str(payload.get("subject", "")).strip()[:180]
    message = str(payload.get("message", "")).strip()[:3000]

    if not message:
        return jsonify({"ok": False, "error": "Message body is required."}), 400

    record = {
        "receivedAt": datetime.now(timezone.utc).isoformat(),
        "name": name or "Anonymous",
        "email": email,
        "subject": subject or "Portfolio Inquiry",
        "message": message,
        "source": "flask-api",
    }

    INSTANCE_DIR.mkdir(parents=True, exist_ok=True)
    with INQUIRY_LOG.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(record, ensure_ascii=False) + "\n")

    return jsonify({
        "ok": True,
        "mode": "flask-api",
        "receivedAt": record["receivedAt"],
    }), 201


@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_spa(path: str):
    if path.startswith("api/"):
        return jsonify({"ok": False, "error": "API endpoint not found"}), 404
    candidate = (DIST_DIR / path).resolve()
    if path and str(candidate).startswith(str(DIST_DIR.resolve())) and candidate.is_file():
        return send_from_directory(DIST_DIR, path)
    return send_from_directory(DIST_DIR, "index.html")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5050"))
    debug = os.environ.get("FLASK_DEBUG", "0") == "1"
    print(f"Serving Dias Ery Baswendro Portfolio on http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=debug)