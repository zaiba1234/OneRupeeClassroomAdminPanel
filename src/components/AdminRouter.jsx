import React from 'react';
import AdminDashboard from './AdminDashboard';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';

const AdminRouter = ({ currentPage }) => {
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'products':
        return <AdminProducts />;
      case 'orders':
        return <AdminOrders />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div>
      {renderPage()}
    </div>
  );
};

export default AdminRouter;
