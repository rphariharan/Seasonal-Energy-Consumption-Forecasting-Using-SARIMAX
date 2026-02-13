
import { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import ModelExplainer from './pages/ModelExplainer';
import DataView from './pages/DataView';

const API_ROOT = 'http://localhost:5000/api';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [region, setRegion] = useState('urban'); // State for selected region

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Pass region param
        const response = await axios.get(`${API_ROOT}/forecast?region=${region}`);
        const res = response.data;

        // Transform data for Recharts
        const combinedData = [];

        res.history.dates.forEach((date, i) => {
          combinedData.push({
            date,
            history: res.history.values[i],
            testActual: null,
            testPred: null,
            future: null
          });
        });

        res.test.dates.forEach((date, i) => {
          const existing = combinedData.find(d => d.date === date);
          if (existing) {
            existing.testActual = res.test.actual[i];
            existing.testPred = res.test.predicted[i];
          } else {
            combinedData.push({
              date,
              history: null,
              testActual: res.test.actual[i],
              testPred: res.test.predicted[i],
              future: null
            });
          }
        });

        res.future.dates.forEach((date, i) => {
          combinedData.push({
            date,
            history: null,
            testActual: null,
            testPred: null,
            future: res.future.values[i]
          });
        });

        setData({ ...res, chartData: combinedData });
      } catch (err) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [region]); // Refetch when region changes

  // Helper context to pass down
  const contextValue = { data, loading, error, region };

  return (
    <BrowserRouter>
      {/* Pass region setters to Layout for the selector */}
      <Routes>
        <Route path="/" element={<Layout context={contextValue} setRegion={setRegion} />}>
          <Route index element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="model" element={<ModelExplainer />} />
          <Route path="data" element={<DataView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
