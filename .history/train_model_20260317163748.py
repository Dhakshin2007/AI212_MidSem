import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
import joblib

# Sample Dataset
data = {
    'area': [1000, 1500, 1800, 2400, 3000, 3500, 4000],
    'bedrooms': [2, 3, 3, 4, 5, 5, 6],
    'bathrooms': [1, 2, 2, 3, 4, 4, 5],
    'price': [300000, 450000, 500000, 680000, 850000, 950000, 1100000]
}

df = pd.DataFrame(data)

X = df[['area', 'bedrooms', 'bathrooms']]
y = df['price']

# Model Training
model = LinearRegression()
model.fit(X, y)

# Save the model
joblib.dump(model, 'model.pkl')
print("Model trained and saved as model.pkl")
