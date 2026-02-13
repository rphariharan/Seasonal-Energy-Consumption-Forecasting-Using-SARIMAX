
# Seasonal Energy Consumption Forecasting (V3.2 - Stable Release)

This version includes a critical fix for the CSS build system and provides the final access points for the application.

## 1. Technical Fixes
*   **Tailwind CSS v4 Configuration**: Resolved a plugin conflict by migrating to `@tailwindcss/postcss`. The styling engine is now fully operational.
*   **UI Stability**: The grid layouts, charts, and responsive design elements are rendering correctly.

## 2. Access Points
Due to multiple restarts, the application is serving on an incremented port:

*   **Frontend Dashboard**: [http://localhost:5175](http://localhost:5175)
    *(Open this link to view the app)*
*   **Backend API**: [http://localhost:5000](http://localhost:5000)

## 3. Features to Verified
1.  **Dashboard**: Check the Radar, Pie, and Radial charts.
2.  **Light Mode**: Ensure the background is white/slate with the subtle particle network.
3.  **Regions**: Try switching between "Urban" and "Rural" in the top navbar.

## 4. How to Run (Fresh Start)
If you want to restart everything cleanly:
1.  Kill all running terminals.
2.  Run Backend: `cd backend && python app.py`
3.  Run Frontend: `cd frontend && npm run dev`
