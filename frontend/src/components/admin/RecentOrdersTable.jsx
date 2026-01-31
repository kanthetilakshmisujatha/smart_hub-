// src/admin/components/RecentOrdersTable.jsx
import React from 'react';
import { Calendar } from 'lucide-react';

const recentOrders = [
  { id: '#ORD001', customer: 'Ravi Kumar', product: 'iPhone 16 128GB', amount: '₹69,900', status: 'Delivered', date: '2 hours ago' },
  { id: '#ORD002', customer: 'Priya Sharma', product: 'MacBook Air M3', amount: '₹1,14,990', status: 'Processing', date: '5 hours ago' },
  { id: '#ORD003', customer: 'Amit Patel', product: 'Galaxy Tab S9', amount: '₹74,999', status: 'Shipped', date: '1 day ago' },
  { id: '#ORD004', customer: 'Sneha Reddy', product: 'AirPods Pro 2', amount: '₹24,900', status: 'Delivered', date: '2 days ago' },
];

export default function RecentOrdersTable() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
          <Calendar className="w-5 h-5" /> Recent Orders
        </h2>
      </div>
      <div className="divide-y divide-gray-100">
        {recentOrders.map((order) => (
          <div key={order.id} className="p-6 hover:bg-gray-50 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-900">{order.id}</p>
                <p className="text-sm text-gray-600">{order.customer} • {order.product}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">{order.amount}</p>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                  order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {order.status}
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">{order.date}</p>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-gray-100 text-center">
        <button className="text-blue-600 font-medium hover:underline">View All Orders →</button>
      </div>
    </div>
  );
}