from flask import Flask, request, jsonify
import pandas as pd
import joblib
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow cross-origin requests from React

model = joblib.load('random_forest_model.joblib')

columns = ['gender', 'age', 'hypertension', 'heart_disease',
           'smoking_history', 'bmi', 'HbA1c_level', 'blood_glucose_level']

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    sample = [data[col] for col in columns]
    df = pd.DataFrame([sample], columns=columns)
    prediction = model.predict(df)[0]
    return jsonify({'prediction': int(prediction)})

if __name__ == '__main__':
    app.run(debug=True)
