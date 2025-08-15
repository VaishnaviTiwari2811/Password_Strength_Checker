from flask import Flask, render_template, request, jsonify
import re

app = Flask(__name__)

def password_strength(password):
    suggestions = []
    score = 0

    if len(password) >= 8:
        score += 1
    else:
        suggestions.append("Use at least 8 characters")

    if re.search(r"[a-z]", password):
        score += 1
    else:
        suggestions.append("Add lowercase letters")

    if re.search(r"[A-Z]", password):
        score += 1
    else:
        suggestions.append("Add uppercase letters")

    if re.search(r"[0-9]", password):
        score += 1
    else:
        suggestions.append("Add numbers")

    if re.search(r"[^A-Za-z0-9]", password):
        score += 1
    else:
        suggestions.append("Add special characters (!@#$%)")

    strength = "Weak"
    if score >= 4:
        strength = "Strong"
    elif score == 3:
        strength = "Medium"

    return strength, suggestions

@app.route("/")
def index():
    return render_template("index.html")  # make sure your HTML file is named index.html

@app.route("/check_strength", methods=["POST"])
def check_strength():
    data = request.get_json()
    password = data.get("password", "")
    strength, suggestions = password_strength(password)
    return jsonify({"strength": strength, "suggestions": suggestions})

if __name__ == "__main__":
    app.run(debug=True)
