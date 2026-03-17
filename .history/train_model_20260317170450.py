import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
import joblib

data = {
    'area': [1000, 1500, 1800, 2400, 3000, 3500, 4000],
    'bedrooms': [2, 3, 3, 4, 5, 5, 6],
    'bathrooms': [1, 2, 2, 3, 4, 4, 5],
    'price': [40, 60, 65, 85, 110, 115, 125]
}

df = pd.DataFrame(data)

X = df[['area', 'bedrooms', 'bathrooms']]
y = df['price']

model = LinearRegression()
model.fit(X, y)

joblib.dump(model, 'model.pkl')
print("Model trained and saved as model.pkl")


reduce the ui codes in App.jsx make it like a student as it is an exam we should not flex what we haven't known to use