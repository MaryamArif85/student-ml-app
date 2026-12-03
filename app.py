# app.py
from flask import Flask, request, render_template, jsonify
import joblib
import numpy as np

app = Flask(__name__)
model = joblib.load("model/student_model.pkl")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    hours = float(request.form["hours"])
    prediction = model.predict([[hours]])[0]
    prediction = round(min(max(prediction, 0), 100), 2)
    return render_template("index.html", prediction=prediction, hours=hours)

if __name__ == "__main__":
    app.run(debug=True)