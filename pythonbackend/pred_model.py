from flask import Flask, request, jsonify
import joblib
import pandas as pd

app = Flask(__name__)

# Load your trained scikit-learn pipeline
model = joblib.load('fraud_detection_pipeline.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get the JSON data sent from Node.js
        data = request.json
        
        # Convert the JSON dictionary into a pandas DataFrame
        # The model pipeline expects a 2D array or DataFrame format
        df = pd.DataFrame([data])
        
        # Make the prediction
        prediction = model.predict(df)
        probability = model.predict_proba(df)[:, 1] # Probability of being fraud
        print(float(probability[0]))
        return jsonify({
            'is_fraud': int(prediction[0]),
            'fraud_probability': float(probability[0])
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    # Run the Python server on port 5000
    app.run(port=5000, debug=True)