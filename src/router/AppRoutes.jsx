import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LearningSaintLogin from '../components/LearningSaintLogin';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LearningSaintLogin />} />
      <Route path="/login" element={<LearningSaintLogin />} />
    </Routes>
  );
}

export default AppRoutes;