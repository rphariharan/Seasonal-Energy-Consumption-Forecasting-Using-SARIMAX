
# Implementation Plan v3.0 - Light Mode & "Chart Pack"

## User Feedback
-   "UI is very worst" -> Switch to **Light Mode** (Clean, Professional).
-   "No visualization charts" -> **Add 3-4 NEW chart types** immediately visible on the dashboard.
-   "3D animation in background" -> **Retune 3D** for light mode (Subtle nodes/connections).

## 1. Visual Overhaul (Light Mode)
-   [MODIFY] `src/index.css`:
    -   `--color-bg-base`: `#f8fafc` (Slate-50).
    -   `--color-text-primary`: `#0f172a` (Slate-900).
    -   `--color-bg-surface`: `#ffffff` (White).
    -   Note: Glassmorphism needs `rgba(255, 255, 255, 0.7)` and dark borders.

## 2. "More Charts" Strategy (Dashboard.jsx)
We will add "synthetic" metrics derived from the main data to populate these charts:
-   **Radar Chart**: Compare CURRENT month vs AVERAGE month across 5 dimensions (Peak, Off-Peak, Stability, Efficiency, Cost).
-   **Pie Chart**: Simulated "Energy Mix" (Renewable vs Fossil) based on load (just for visualization demo).
-   **Radial Bar**: "daily Reliability Score".
-   **Composed Chart**: Bar (Usage) + Line (Temperature) combined.

## 3. Data Enhancement
-   [MODIFY] `backend/model.py`:
    -   Calculate "Peak Load", "Off-Peak Load", "Efficiency Score" to feed the Radar Chart.

## 4. 3D Background Update
-   [MODIFY] `Scene3D.jsx`:
    -   Change particle color to `#64748b` (Slate-500).
    -   Increase count slightly for a "network" feel.

## 5. Execution
1.  Update CSS (Instant visual fix).
2.  Update 3D Background.
3.  Update Backend (New metrics).
4.  Update Dashboard Component (Add new Recharts).
