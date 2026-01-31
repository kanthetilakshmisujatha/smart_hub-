// src/admin/layout/AdminLayout.jsx
import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  BarChart3, Package, Plus, ShoppingCart, Users, TrendingUp, Settings, LogOut, Menu, X
} from 'lucide-react';

const menuItems = [
  { id: 'overview', label: 'Overview', icon: BarChart3, path: '/admin' },
  { id: 'products', label: 'Products', icon: Package, path: '/admin/products' },
  { id: 'add-product', label: 'Add Product', icon: Plus, path: '/admin/add-product' },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
  { id: 'customers', label: 'Customers', icon: Users, path: '/admin/customers' },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp, path: '/admin/analytics' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;

  const handleMenuClick = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    // Futureలో token clear చెయ్
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white shadow-lg transition-all duration-300 flex flex-col`}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h1 className={`font-bold text-2xl text-blue-600 ${!sidebarOpen && 'hidden'}`}>
              Admin Panel
            </h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.path)}
              className={`w-full flex items-center gap-4 p-4 rounded-lg mb-2 transition ${
                currentPath === item.path
                  ? 'bg-blue-50 text-blue-600 font-semibold'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className={`${!sidebarOpen && 'hidden'} text-left`}>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-red-50 text-red-600 transition"
          >
            <LogOut className="w-5 h-5" />
            <span className={`${!sidebarOpen && 'hidden'}`}>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}