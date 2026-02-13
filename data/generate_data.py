import pandas as pd
import numpy as np
import os

def generate_region_data(region_name, base_load, trend_factor, noise_level, seasonal_amp):
    print(f"Generating data for: {region_name}...")
    dates = pd.date_range(start='2018-01-01', periods=8760*5, freq='h')
    
    # Common Temperature (Assume same climate zone, different usage patterns)
    day_of_year = dates.dayofyear
    hour_of_day = dates.hour
    temp_annual = 15 - 10 * np.cos((day_of_year - 20) * 2 * np.pi / 365)
    temp_daily = 5 * np.sin((hour_of_day - 9) * 2 * np.pi / 24)
    temp_noise = np.random.normal(0, 2, len(dates))
    temperature = temp_annual + temp_daily + temp_noise

    # Energy Consumption Logic tailored by region
    
    # 1. Base Load & Trend
    # Urban: High growth (Trend) | Industrial: Flat high load | Rural: Low load
    base = base_load + (np.arange(len(dates)) / len(dates)) * trend_factor
    
    # 2. Temperature Effect
    # Urban: High AC/Heating sensitivity | Industrial: Low sensitivity | Rural: High Heating
    temp_effect = 0.8 * (temperature - 18)**2 
    if region_name == 'Industrial':
        temp_effect *= 0.2 # Machines don't care much about comfort
    
    # 3. Time of Day (ToD)
    # Urban: 9-5 peaks + Evening | Industrial: 24/7 or Shift peaks | Rural: Morning/Night
    if region_name == 'Industrial':
        tod_effect = 10 * np.sin((hour_of_day) * 2 * np.pi / 24) # Flatter
    else:
        tod_effect = 20 * np.sin((hour_of_day - 7) * 2 * np.pi / 24) + \
                     15 * np.sin((hour_of_day - 19) * 2 * np.pi / 24)

    # 4. Weekend Effect
    is_weekend = dates.weekday >= 5
    if region_name == 'Industrial':
        weekend_effect = np.where(is_weekend, -5, 0) # Factories might run 24/7
    else:
        weekend_effect = np.where(is_weekend, -seasonal_amp, 0)
    
    # 5. Noise
    noise = np.random.normal(0, noise_level, len(dates))
    
    consumption = base + temp_effect + tod_effect + weekend_effect + noise
    consumption = np.maximum(consumption, 50)
    
    df = pd.DataFrame({
        'Datetime': dates,
        'Temperature': temperature,
        'Energy_Consumption': consumption
    })
    
    # Define file path
    # Ensure 'data' directory exists relative to this script or cwd
    # We will assume running from project root, so 'data/'
    output_dir = 'data' 
    if not os.path.exists(output_dir):
        # Fallback if running inside data dir
        if os.getcwd().endswith('data'):
             output_dir = '.'
        else:
             os.makedirs(output_dir, exist_ok=True)
             
    output_path = os.path.join(output_dir, f'energy_{region_name.lower()}.csv')
    df.to_csv(output_path, index=False)
    print(f"Saved to {output_path}")

if __name__ == "__main__":
    # 1. Urban: High baseload, increasing trend, consumer-like patterns
    generate_region_data('Urban', base_load=300, trend_factor=50, noise_level=15, seasonal_amp=25)
    
    # 2. Industrial: Very high baseload, flat trend, low noise (process driven)
    generate_region_data('Industrial', base_load=800, trend_factor=10, noise_level=5, seasonal_amp=10)
    
    # 3. Rural: Low baseload, some trend, high seasonality impact
    generate_region_data('Rural', base_load=100, trend_factor=20, noise_level=10, seasonal_amp=15)

