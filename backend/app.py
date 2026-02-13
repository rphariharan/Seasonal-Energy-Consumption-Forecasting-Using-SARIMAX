
from flask import Flask, jsonify, request
from flask_cors import CORS
import model
import os

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

AVAILABLE_REGIONS = [
    {"id": "urban", "name": "Urban Metropolis"},
    {"id": "industrial", "name": "Industrial Hub"},
    {"id": "rural", "name": "Rural District"}
]

@app.route('/api/regions', methods=['GET'])
def get_regions():
    return jsonify(AVAILABLE_REGIONS)

@app.route('/api/forecast', methods=['GET'])
def get_forecast():
    try:
        region_id = request.args.get('region', 'urban').lower()
        
        # Validate region
        if region_id not in [r['id'] for r in AVAILABLE_REGIONS]:
            return jsonify({"error": "Invalid region ID"}), 400
            
        # Load Data for Region
        df = model.load_and_process_data(region_id)
        
        if df is None:
            return jsonify({"error": f"Failed to load data for {region_id}"}), 500
            
        # Train and Forecast
        results = model.train_sarimax_model(df)
        
        if "error" in results:
             return jsonify(results), 500
             
        return jsonify(results)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/', methods=['GET'])
def health_check():
    return jsonify({"status": "Backend running", "regions": AVAILABLE_REGIONS})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
