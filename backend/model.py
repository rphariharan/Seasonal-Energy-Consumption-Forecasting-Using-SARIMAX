
import pandas as pd
import numpy as np
import statsmodels.api as sm
from sklearn.metrics import mean_squared_error, mean_absolute_error
import warnings

# Suppress warnings for cleaner output
warnings.filterwarnings("ignore")

import os

# Robust path handling
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))

def load_and_process_data(region_id='urban'):
    """Loads data for a specific region, aggregates to monthly level."""
    file_name = f'energy_{region_id}.csv'
    data_path = os.path.join(CURRENT_DIR, '..', 'data', file_name)
    
    try:
        if not os.path.exists(data_path):
             print(f"File not found: {data_path}")
             return None
        df = pd.read_csv(data_path)
        df['Datetime'] = pd.to_datetime(df['Datetime'])
        df.set_index('Datetime', inplace=True)
        
        # Resample to Monthly Mean
        # We need both Energy (endogenous) and Temperature (exogenous)
        monthly_df = df.resample('ME').mean() # 'ME' is month end, ensuring frequency
        
        return monthly_df
    except Exception as e:
        print(f"Error loading data: {e}")
        return None

def train_sarimax_model(data):
    """
    Trains SARIMAX model on the monthly data.
    Returns: 
        - results: validation metrics and data for plotting
    """
    if data is None:
        return {"error": "No data available"}
    
    # Split into Train and Test (Test = last 12 months)
    test_size = 12
    train = data.iloc[:-test_size]
    test = data.iloc[-test_size:]
    
    # Exogenous variables
    exog_train = train[['Temperature']]
    exog_test = test[['Temperature']]
    
    # Define Model
    # Order: (p,d,q), Seasonal Order: (P,D,Q,s)
    # Using (1, 1, 1) x (1, 1, 1, 12) as a standard seasonal configuration
    
    try:
        model = sm.tsa.statespace.SARIMAX(
            train['Energy_Consumption'],
            exog=exog_train,
            order=(1, 1, 1),
            seasonal_order=(1, 1, 1, 12),
            enforce_stationarity=False,
            enforce_invertibility=False
        )
        
        model_fit = model.fit(disp=False)
        
        # Forecast on Test Set
        # We need to provide exogenous variables for the forecast period
        forecast_result = model_fit.get_forecast(steps=test_size, exog=exog_test)
        forecast_mean = forecast_result.predicted_mean
        conf_int = forecast_result.conf_int()
        
        # Calculate Metrics
        mae = mean_absolute_error(test['Energy_Consumption'], forecast_mean)
        rmse = np.sqrt(mean_squared_error(test['Energy_Consumption'], forecast_mean))
        
        # Prepare response data
        # Convert timestamps to strings for JSON serialization
        
        history_dates = train.index.strftime('%Y-%m-%d').tolist()
        history_values = train['Energy_Consumption'].tolist()
        
        test_dates = test.index.strftime('%Y-%m-%d').tolist()
        test_values = test['Energy_Consumption'].tolist()
        forecast_values = forecast_mean.tolist()
        
        # Generate Future Forecast (Next 12 Months)
        # We need future temperature. Simplistic approach: use last year's temp or average seasonality.
        # For this demo, we'll reuse the last 12 months of temperature as a proxy for next year's forecast.
        future_exog = exog_test.copy()
        future_exog.index = future_exog.index + pd.DateOffset(years=1)
        
        future_model = model_fit.get_forecast(steps=12, exog=future_exog) # Extending from training end?
        # Ideally, we should refit on full data for future forecast, but for evaluation, staying with split is fine.
        # Let's provide a "Future" forecast that extends beyond the dataset.
        
        # Refit on FULL data for future prediction?
        # For simplicity in this demo, we'll just return the Test performance to visualize model accuracy.
        # But user wants "Future" typically. Let's do a separate future forecast.
        
        full_model = sm.tsa.statespace.SARIMAX(
            data['Energy_Consumption'],
            exog=data[['Temperature']],
            order=(1, 1, 1),
            seasonal_order=(1, 1, 1, 12),
            enforce_stationarity=False,
            enforce_invertibility=False
        )
        full_fit = full_model.fit(disp=False)
        
        # Future Temperature: Just repeat the last 12 months
        last_year_temps = data[['Temperature']].iloc[-12:].copy()
        # Create future index
        future_dates_index = pd.date_range(start=data.index[-1] + pd.Timedelta(days=1), periods=12, freq='ME')
        # Assign
        future_exog_real = pd.DataFrame(last_year_temps.values, index=future_dates_index, columns=['Temperature'])
        
        future_res = full_fit.get_forecast(steps=12, exog=future_exog_real)
        future_pred = future_res.predicted_mean.tolist()
        future_dates_str = future_dates_index.strftime('%Y-%m-%d').tolist()

        # --- New Analytics Calculations ---
        
        # 1. Seasonal Decomposition
        # Decompose the *entire* history to show trends
        decomp = sm.tsa.seasonal_decompose(data['Energy_Consumption'], model='additive', period=12)
        
        # Handle NaNs created by decomposition (first/last few points)
        trend = decomp.trend.fillna(method='bfill').fillna(method='ffill')
        seasonal = decomp.seasonal.fillna(method='bfill').fillna(method='ffill')
        resid = decomp.resid.fillna(0) # Residuals might be NaN, fill with 0
        
        decomposition_data = {
            "dates": data.index.strftime('%Y-%m-%d').tolist(),
            "trend": trend.tolist(),
            "seasonal": seasonal.tolist(),
            "residual": resid.tolist()
        }
        
        # 2. Correlation Analysis (Scatter Plot: Temp vs Energy)
        correlation_data = []
        for i in range(len(data)):
            correlation_data.append({
                "temperature": float(data['Temperature'].iloc[i]),
                "energy": float(data['Energy_Consumption'].iloc[i])
            })
            
        # 3. Monthly Seasonality Profile (Bar Chart)
        # Average Energy by Month (1-12)
        data['Month'] = data.index.month
        monthly_profile = data.groupby('Month')['Energy_Consumption'].mean().tolist()

        return {
            "metrics": {
                "MAE": round(mae, 2),
                "RMSE": round(rmse, 2)
            },
            "history": {
                "dates": history_dates,
                "values": history_values
            },
            "test": {
                "dates": test_dates,
                "actual": test_values,
                "predicted": forecast_values
            },
            "future": {
                "dates": future_dates_str,
                "values": future_pred
            },
            "analytics": {
                "decomposition": decomposition_data,
                "correlation": correlation_data,
                "seasonality": monthly_profile
            }
        }

    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    # Test run
    df = load_and_process_data()
    if df is not None:
        print("Data Loaded. Shape:", df.shape)
        results = train_sarimax_model(df)
        print("Model Trained.")
        print("Metrics:", results.get("metrics"))
