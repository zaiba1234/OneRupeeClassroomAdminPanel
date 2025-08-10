import React, { useState } from 'react';
import AdminRouter from './AdminRouter';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const menuItems = [
    { name: 'Dashboard', icon: '📊', page: 'dashboard' },
    { name: 'Products', icon: '📦', page: 'products' },
    { name: 'Orders', icon: '📋', page: 'orders' },
    { name: 'Customers', icon: '👥', page: 'customers' },
    { name: 'Analytics', icon: '📈', page: 'analytics' },
    { name: 'Settings', icon: '⚙️', page: 'settings' },
  ];

  const handleLogout = () => {
    alert('Logout functionality removed - this is a demo admin panel');
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSidebarOpen(false); // Close sidebar on mobile after navigation
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              </div>
            </div>
            <span className="text-xl font-bold text-gray-800">Learning Saint</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>
        
        <nav className="mt-6 px-3">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handlePageChange(item.page)}
              className={`flex items-center w-full px-3 py-3 rounded-lg transition-colors duration-200 mb-1 ${
                currentPage === item.page
                  ? 'bg-orange-50 text-orange-600'
                  : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              <span className="text-xl mr-3">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
          
          {/* Logout button */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-3 py-3 text-red-600 rounded-lg hover:bg-red-50 transition-colors duration-200"
            >
              <span className="text-xl mr-3">🚪</span>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <div className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center justify-between px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
          >
            ☰
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                🔔
              </button>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              <span className="text-gray-700 font-medium">Admin User</span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="p-6">
          <AdminRouter currentPage={currentPage} />
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;
