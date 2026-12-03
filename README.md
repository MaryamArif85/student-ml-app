# Student Marks Predictor

A simple Machine Learning web app that predicts student marks based on study hours.

Built with Python, Flask, scikit-learn, and Docker.

🔗 GitHub Repo: https://github.com/MaryamArif85/student-ml-app

## Demo

Enter study hours (e.g. `5`) → Get predicted marks out of 100.

Example: `2.0 hours → 30.0 / 100`


## Project Structure
```
student_ml_app/
├── app.py               # Flask web app
├── train.py             # Trains the ML model
├── requirements.txt     # Python dependencies
├── Dockerfile.vercel    # Docker image
├── model/               # Saved trained model
├── templates/           # HTML pages
└── static/              # CSS / JS
```

## How to Run Locally

```bash
# 1. Create virtual environment
python -m venv venv
venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Train model (optional, model already saved)
python train.py

# 4. Run app
python app.py

Open: localhost:8080
```
## How to Run with Docker
```
# 1. Build image
docker build -f Dockerfile.vercel -t student-marks-app .

# 2. Run container
docker run -p 8080:8080 student-marks-app

Open: localhost:8080
```
## Tech Stack
```
Python
Flask
scikit-learn
Docker

```