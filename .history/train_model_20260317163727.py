import pandas as pd
import numpy as np
from scikit-learn import LinearRegression
import joblib

area = np.array['1000','1500','1800','2400','3000']
Bedrooms = np.array[2,3,3,4,5]
Bathrooms = np.array[1,2,2,3,4]
Price = [40,60,65,85,110]

x = np.array['area','bedrooms','Bathrooms']
y = np.array['Price']