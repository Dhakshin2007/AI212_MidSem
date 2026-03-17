# 🏠 House Price Prediction Mini AI System

## 📌 Overview
This project is a **mini AI system** developed as part of the AI212 Mid Semester examination.  
It predicts house prices based on input features using a machine learning model, exposes the prediction via an API, and runs inside a Docker container.

📄 Based on Question Paper: AI212 MidSem  
(See uploaded document for full problem statement)

---

## 🚀 Features
- Predict house prices using ML model
- Simple React-based frontend UI
- Backend API for predictions
- Dockerized application for easy deployment

---

## 🧠 Machine Learning Model
- Algorithm: `Linear Regression`
- Library: `scikit-learn`
- Input Features:
  - Area (sq ft)
  - Bedrooms
  - Bathrooms
- Output:
  - Price (in Lakhs)

### Dataset Used
```
Area       = [1000, 1500, 1800, 2400, 3000]
Bedrooms   = [2, 3, 3, 4, 5]
Bathrooms  = [1, 2, 2, 3, 4]
Price      = [40, 60, 65, 85, 110]
```

---

## 🖥️ Frontend (React)
### Inputs:
- Area (sq ft)
- Bedrooms
- Bathrooms

### Functionality:
- Click **Predict** button
- Sends POST request to backend `/predict`
- Displays predicted price

---

## 🔧 Backend API
### Endpoint:
```
POST /predict
```

### Request Body:
```json
{
  "area": 2000,
  "bedrooms": 3,
  "bathrooms": 2
}
```

### Response:
```json
{
  "price": 72.5
}
```

### Responsibilities:
- Load trained model (`model.pkl`)
- Perform prediction
- Return JSON response

---

## 🐳 Dockerization
### Requirements:
- Python
- FastAPI / Flask
- scikit-learn
- numpy

### Steps:
```bash
docker build -t house-ml-app .
docker run -p 8000:8000 house-ml-app
```

---

## 🧪 Testing
- Run the Docker container
- Access API via browser or Postman
- Verify predictions

---

## 📁 Project Structure
```
project/
│── App.jsx        # React UI
│── main.py         # API server
│── model_train.py          # Trained ML model (model.pkl)
│── Dockerfile
│── server.js
│── requirements.txt
```

---

## ⚙️ How to Run Locally

### 1. Clone the repository
```bash
git clone <https://github.com/Dhakshin2007/AI212_MidSem>
cd project
```

### 2. Run Backend
```bash
pip install -r requirements.txt
python train_model.py
python main.py
```

### 3. Run Frontend
```bash
npm install
node server.js
```

---

## 📦 Submission Details
- Name: K Dhakshin
- Roll No: 2024AIB1009

---

## 🎯 Conclusion
This project demonstrates:
- Basic ML model building
- API development
- Frontend-backend integration
- Containerization using Docker

---

## ⚠️ Note
This is a basic implementation for academic purposes.  
Model accuracy is limited due to small dataset.

