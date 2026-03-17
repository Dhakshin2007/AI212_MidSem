from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np



app = Flask(__name__)
CORS(app)

model = joblib.load('model.pkl')

@app.route('/predict',methods=['POST'])
def predict():
    data = request.json
    try:
        area = float(data.get['area'])
        bedrooms = float(data.get['bedrooms'])
        bathrooms = float(data.get['bathrooms'])
        # price = float(data.get['price'])
        
