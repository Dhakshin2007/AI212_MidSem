from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load the model
model = joblib.load('model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    try:
        # Extract features
        area = float(data.get('area'))
        bedrooms = float(data.get('bedrooms'))
        bathrooms = float(data.get('bathrooms'))

        # Prepare input for prediction
        input_data = np.array([[area, bedrooms, bathrooms]])
        
        # Make prediction
        prediction = model.predict(input_data)[0]
        
        return jsonify({'predicted_price': round(prediction, 2)})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
