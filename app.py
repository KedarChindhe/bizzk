from flask import Flask, render_template, request, jsonify
import csv
import os
from datetime import datetime

app = Flask(__name__)

services = [
    {"icon": "✈️", "title": "Airport Transfers", "desc": "On-time pickups and drops for all major airports."},
    {"icon": "🏢", "title": "Corporate Travel", "desc": "Reliable cabs for business meetings and events."},
    {"icon": "🚗", "title": "Outstation Rides", "desc": "Comfortable long-distance travel with pro drivers."},
    {"icon": "🕒", "title": "24/7 Support", "desc": "Round-the-clock assistance for your trips."}
]

stats = [
    {"num": "15+", "label": "Years Experience"},
    {"num": "5000+", "label": "Trips Completed"},
    {"num": "3000+", "label": "Happy Customers"}
]

BOOKINGS_FILE = "bookings.csv"


def init_csv():
    if not os.path.exists(BOOKINGS_FILE):
        with open(BOOKINGS_FILE, "w", newline="", encoding="utf-8") as f:
            writer = csv.writer(f)
            writer.writerow(["pickup", "drop", "date", "time", "created_at"])


@app.route("/")
def home():
    ceo = {
        "name": "Ganesh Kharat",
        "role": "Founder & CEO, Bizcart Cabs",
        "experience": "15+ years in the travel and mobility industry.",
        "summary": (
            "Ganesh Kharat has built Bizcart Cabs on punctuality, safety, and genuinely caring "
            "about every rider’s journey."
        )
    }
    return render_template("index.html", services=services, stats=stats, ceo=ceo)


@app.route("/book", methods=["POST"])
def book():
    init_csv()
    data = request.get_json(silent=True) or {}
    pickup = data.get("pickup", "").strip()
    drop = data.get("drop", "").strip()
    date = data.get("date", "").strip()
    time = data.get("time", "").strip()

    if not (pickup and drop and date and time):
        return jsonify({"success": False, "message": "All fields are required."}), 400

    with open(BOOKINGS_FILE, "a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([pickup, drop, date, time, datetime.now().isoformat(timespec="seconds")])

    return jsonify({"success": True, "message": "Thank you! Your ride request has been received."})


if __name__ == "__main__":
    init_csv()
    app.run(debug=True)
