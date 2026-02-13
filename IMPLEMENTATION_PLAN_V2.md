
# Implementation Plan v2.0 - "Next Gen" UI & Multi-Region

## User Goals
1.  **"Attractive & Beautiful UI"**: Immersive 3D background, glassmorphism+, smooth animations.
2.  **"Use Many Datasets"**: Support multiple diverse regions (Urban, Industrial, Rural).
3.  **"More Visualization"**: Add comparative views and better interactions.

## 1. Data Layer Expansion
-   [MODIFY] `data/generate_data.py`:
    -   Refactor to generate **3 separate CSVs**:
        1.  `energy_urban.csv` (High variability, weather sensitive).
        2.  `energy_industrial.csv` (Flat baseload, low noise).
        3.  `energy_rural.csv` (High seasonality).

## 2. Backend Upgrade
-   [MODIFY] `backend/model.py`:
    -   Refactor `load_and_process_data` to accept a `region_id`.
    -   Cache models per region (simple dictionary cache).
-   [MODIFY] `backend/app.py`:
    -   Update `/api/forecast` to accept `?region=urban`.
    -   Add endpoint `/api/regions` to list available datasets.

## 3. Frontend "Next-Gen" Overhaul
-   **Dependencies**: `npm install three @types/three @react-three/fiber @react-three/drei framer-motion`
-   **3D Background**:
    -   [NEW] `src/components/Scene3D.jsx`: A "constellation" or "energy flow" particle system that reacts to mouse movement.
-   **Navigation & Layout**:
    -   [MODIFY] `Layout.jsx`: Add a **Region Selector** dropdown in the header.
    -   [MODIFY] `App.jsx`: Manage `selectedRegion` state and re-fetch data on change.
-   **Animations**:
    -   Use `framer-motion` for:
        -   Page Transitions (Fade/Slide).
        -   Staggered entrance for cards.
        -   Number counting for metrics.

## 4. Execution Order
1.  Data Generation (3 regions).
2.  Backend Logic (Handle regions).
3.  Frontend Install & 3D Setup.
4.  Frontend Animation Integration.
