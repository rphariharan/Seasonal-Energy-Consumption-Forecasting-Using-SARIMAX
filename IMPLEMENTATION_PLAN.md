
# Implementation Plan - Multi-Page Project Restructure

## Goal
Transform the single-page dashboard into a robust multi-page application to provide:
1.  **More Visualizations**: Dedicated 'Analytics' page.
2.  **Model Explanation**: Dedicated 'Model Insights' page.
3.  **Data Inspection**: Dedicated 'Raw Data' page.

## Proposed Changes

### Backend (`backend/`)
-   [MODIFY] `model.py`
    -   Add `seasonal_decompose` from `statsmodels`.
    -   Compute `decomposition` (Trend, Seasonal, Resid).
    -   Compute `correlation` (Temperature vs Energy).
    -   Compute `monthly_seasonality` (Average energy per month).

### Frontend (`frontend/`)
-   [MODIFY] `package.json`: Add `react-router-dom`.
-   [NEW] `src/components/Layout.jsx`: Application shell with Navigation Bar.
-   [NEW] `src/pages/Dashboard.jsx`: Move current main view here.
-   [NEW] `src/pages/Analytics.jsx`: Implement new charts:
    -   Seasonal Decomposition (3 Line Charts).
    -   Temperature vs Energy (Scatter Plot).
    -   Monthly Averages (Bar Chart).
-   [NEW] `src/pages/ModelExplainer.jsx`: Static text & diagrams explaining SARIMAX.
-   [NEW] `src/pages/DataView.jsx`: Table view of historical data.
-   [MODIFY] `src/App.jsx`: Setup `BrowserRouter`, `Routes`, and `Route`.

## Verification Plan
1.  **Automated**: None (Visual / UI focused).
2.  **Manual**:
    -   Click "Analytics" in Nav -> Verify new charts load.
    -   Click "Model Insights" -> Verify text is readable.
    -   Click "Data" -> Verify table renders rows.
    -   Check Console for React Router errors.
    -   Check Backend Terminal for `/api/forecast` success.
