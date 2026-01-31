import React from 'react';

export default function Analytics() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Analytics & Reports</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-5xl font-bold text-blue-600">₹48.5L</h2>
          <p className="text-gray-600 mt-2">Total Revenue (This Month)</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-5xl font-bold text-green-600">842</h2>
          <p className="text-gray-600 mt-2">Total Orders</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-5xl font-bold text-purple-600">92%</h2>
          <p className="text-gray-600 mt-2">Customer Satisfaction</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-xl text-gray-600">Detailed Charts & Reports Coming Soon... 📊</p>
      </div>
    </div>
  );
}