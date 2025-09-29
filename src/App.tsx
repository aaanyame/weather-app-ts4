import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import WeatherDetail from './pages/WeatherDetail';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/weather/:city" element={<WeatherDetail />} />
    </Routes>
  );
};

export default App;
