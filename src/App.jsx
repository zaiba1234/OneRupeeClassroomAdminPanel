import React, { useState } from 'react';
import LearningSaintLogin from './components/LearningSaintLogin';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <LearningSaintLogin onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <AdminLayout>
      <AdminDashboard />
    </AdminLayout>
  );
}

export default App;