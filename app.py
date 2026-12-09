
from flask import Flask, render_template, request, jsonify, send_from_directory
from pathlib import Path
from datetime import datetime, timezone
from threading import Lock
import json

BASE_DIR = Path(__file__).resolve().parent

LEADERBOARD_FILE = BASE_DIR / "leaderboard.json"
RECIPE_DIR = BASE_DIR / "kitchen-recipes"
IMAGE_DIR = BASE_DIR / "images"

app = Flask(__name__)

file_lock = Lock()

VALID_KITCHENS = {"asian", "bakery", "italian"}


def read_scores():
    """Read saved leaderboard records."""
    if not LEADERBOARD_FILE.exists():
        return []

    try:
        with open(LEADERBOARD_FILE, "r", encoding="utf-8") as file:
            records = json.load(file)

        if isinstance(records, list):
            return records

        return []

    except (OSError, json.JSONDecodeError):
        return []


def write_scores(records):
    """Write leaderboard records to JSON."""
    with open(LEADERBOARD_FILE, "w", encoding="utf-8") as file:
        json.dump(records, file, indent=4, ensure_ascii=False)


def sort_scores(records):
    """Sort scores from highest to lowest."""
    return sorted(
        records,
        key=lambda record: (
            int(record.get("score", 0)),
            record.get("created_at", "")
        ),
        reverse=True
    )


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/<page>")
def pages(page):
    allowed_pages = {
        "index.html",
        "validation.html",
        "kitchenhub.html",
        "kitchen.html",
        "leaderboard.html"
    }

    if page not in allowed_pages:
        return "Page not found", 404

    return render_template(page)


@app.route("/kitchen-recipes/<path:filename>")
def recipes(filename):
    return send_from_directory(RECIPE_DIR, filename)


@app.route("/images/<path:filename>")
def images(filename):
    return send_from_directory(IMAGE_DIR, filename)

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Kitchen Rescue API is running"
    })


@app.route("/api/scores", methods=["POST"])
def save_score():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON data"}), 400

    player_name = str(data.get("player_name", "")).strip()
    kitchen = str(data.get("kitchen", "")).strip().lower()

    try:
        score = int(data.get("score"))
    except (ValueError, TypeError):
        return jsonify({"error": "Score must be a number"}), 400

    if not player_name:
        return jsonify({"error": "Player name is required"}), 400

    if len(player_name) > 20:
        return jsonify({"error": "Name must be 20 characters or fewer"}), 400

    if kitchen not in VALID_KITCHENS:
        return jsonify({"error": "Invalid kitchen"}), 400

    if score < 0:
        return jsonify({"error": "Score cannot be negative"}), 400

    new_record = {
        "player_name": player_name,
        "score": score,
        "kitchen": kitchen,
        "created_at": datetime.now(timezone.utc).isoformat()
    }

    try:
        with file_lock:
            records = read_scores()
            records.append(new_record)

            records = sort_scores(records)[:5]

            write_scores(records)

        return jsonify({
            "message": "Score saved successfully",
            "leaderboard": records
        }), 201

    except OSError:
        return jsonify({"error": "Unable to save score"}), 500


@app.route("/api/leaderboard", methods=["GET"])
def get_leaderboard():

    with file_lock:
        records = sort_scores(read_scores())[:5]

    return jsonify({
        "leaderboard": records
    })


if __name__ == "__main__":
    app.run(debug=True)
