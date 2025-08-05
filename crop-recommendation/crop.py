import sys
import joblib

# Load trained model
model = joblib.load('crop_model.pkl')

# Read inputs from command line
inputs = list(map(float, sys.argv[1:]))

# Make prediction
prediction = model.predict([inputs])
print(prediction[0])
