// src/admin/pages/Overview.jsx
import React from 'react';
import { Package, ShoppingCart, IndianRupee, Users, Calendar, Plus, Package as PackageIcon, TrendingUp, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const stats = [
  { title: 'Total Products', value: '1,248', icon: Package, change: '+12%' },
  { title: 'Total Orders', value: '842', icon: ShoppingCart, change: '+23%' },
  { title: 'Total Revenue', value: '₹48,52,900', icon: IndianRupee, change: '+18%' },
  { title: 'Active Users', value: '3,456', icon: Users, change: '+8%' },
];

const recentOrders = [
  { id: '#ORD001', customer: 'Ravi Kumar', product: 'iPhone 16 128GB', amount: '₹69,900', status: 'Delivered', date: '2 hours ago' },
  { id: '#ORD002', customer: 'Priya Sharma', product: 'MacBook Air M3', amount: '₹1,14,990', status: 'Processing', date: '5 hours ago' },
  { id: '#ORD003', customer: 'Amit Patel', product: 'Galaxy Tab S9', amount: '₹74,999', status: 'Shipped', date: '1 day ago' },
  { id: '#ORD004', customer: 'Sneha Reddy', product: 'AirPods Pro 2', amount: '₹24,900', status: 'Delivered', date: '2 days ago' },
  { id: '#ORD005', customer: 'Vikram Singh', product: 'Dell XPS 13', amount: '₹1,39,999', status: 'Delivered', date: '3 days ago' },
];

export default function Overview() {
  const navigate = useNavigate();

  const quickActions = [
    { icon: Plus, label: 'Add New Product', route: '/admin/add-product' },
    { icon: PackageIcon, label: 'Manage Products', route: '/admin/products' },
    { icon: TrendingUp, label: 'View Analytics', route: '/admin/analytics' },
    { icon: MessageSquare, label: 'Customer Queries', route: '/admin/queries' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Clean Welcome Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Welcome back, Admin! 👋</h1>
          <p className="text-xl text-gray-600">Here's your store overview – January 26, 2026</p>
        </div>

        {/* Stats Cards - Clean & Minimal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-4 bg-gray-100 rounded-xl">
                  <stat.icon className="w-8 h-8 text-gray-700" />
                </div>
                <span className="text-lg font-semibold text-green-600">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</h3>
              <p className="text-lg text-gray-600">{stat.title}</p>
            </div>
          ))}
        </div>

        {/* Recent Orders + Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Recent Orders - Clean Design */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
            <div className="border-b border-gray-200 p-8">
              <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-4">
                <Calendar className="w-8 h-8 text-gray-700" />
                Recent Orders
              </h2>
            </div>

            <div className="divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-8 hover:bg-gray-50 transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-4 mb-3">
                        <p className="text-xl font-bold text-gray-900">{order.id}</p>
                        <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-lg font-medium text-gray-800">{order.customer}</p>
                      <p className="text-gray-600">{order.product}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">{order.amount}</p>
                      <p className="text-sm text-gray-500 mt-2">{order.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Orders - Working */}
            <div className="p-6 border-t border-gray-200 text-center">
              <button
                onClick={() => navigate('/admin/orders')}
                className="text-blue-600 font-semibold text-lg hover:text-blue-700 hover:underline flex items-center justify-center gap-2 mx-auto"
              >
                View All Orders
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Quick Actions - Simple & Clean */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-8">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate(action.route)}
                  className="group p-10 border-2 border-gray-200 rounded-2xl hover:border-gray-400 hover:shadow-lg transition-all duration-300 flex flex-col items-center"
                >
                  <action.icon className="w-16 h-16 text-gray-700 mb-6 group-hover:text-gray-900 transition" />
                  <p className="text-xl font-semibold text-gray-800 group-hover:text-gray-900">
                    {action.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}