// src/admin/components/QuickActionsGrid.jsx
import React from 'react';
import { Plus, Package, TrendingUp, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function QuickActionsGrid() {
  const navigate = useNavigate();

  const actions = [
    { icon: Plus, label: 'Add New Product', color: 'blue', onClick: () => navigate('/admin/add-product') },
    { icon: Package, label: 'Manage Stock', color: 'green' },
    { icon: TrendingUp, label: 'View Analytics', color: 'purple' },
    { icon: Users, label: 'Customer Queries', color: 'orange' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            className={`p-6 bg-${action.color}-50 hover:bg-${action.color}-100 rounded-xl text-center transition`}
          >
            <action.icon className={`w-10 h-10 text-${action.color}-600 mx-auto mb-3`} />
            <p className="font-semibold text-gray-900">{action.label}</p>
          </button>
        ))}
      </div>
    </div>
  );
}