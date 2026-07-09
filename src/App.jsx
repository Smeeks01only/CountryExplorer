import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Favourites from './pages/Favourites';
import CountryDetails from './pages/CountryDetails';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-primary text-gray-900 dark:text-text-dark transition-colors duration-300">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/country/:name" element={<CountryDetails />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </div>
  );
}

export default App;