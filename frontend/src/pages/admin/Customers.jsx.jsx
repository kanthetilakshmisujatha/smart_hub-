// src/pages/admin/Customers.jsx
import React from 'react';
import { Users, Mail, Phone, MapPin, Calendar, ShoppingBag } from 'lucide-react';

const customers = [
  { id: 1, name: 'Ravi Kumar', email: 'ravi@example.com', phone: '+91 98765 43210', location: 'Hyderabad', joined: '15 Jan 2026', orders: 12, totalSpent: '₹45,890' },
  { id: 2, name: 'Priya Sharma', email: 'priya@gmail.com', phone: '+91 87654 32109', location: 'Bangalore', joined: '10 Jan 2026', orders: 8, totalSpent: '₹32,500' },
  { id: 3, name: 'Amit Patel', email: 'amit.patel@yahoo.com', phone: '+91 76543 21098', location: 'Mumbai', joined: '08 Jan 2026', orders: 15, totalSpent: '₹68,200' },
  { id: 4, name: 'Sneha Reddy', email: 'sneha.reddy@outlook.com', phone: '+91 65432 10987', location: 'Chennai', joined: '05 Jan 2026', orders: 6, totalSpent: '₹24,900' },
  { id: 5, name: 'Vikram Singh', email: 'vikram.singh@hotmail.com', phone: '+91 54321 09876', location: 'Delhi', joined: '02 Jan 2026', orders: 20, totalSpent: '₹89,999' },
];

export default function Customers() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 flex items-center gap-4">
        <Users className="w-10 h-10 text-blue-600" />
        Customers Management
      </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <p className="text-lg text-gray-600">Total Customers: <span className="font-bold text-2xl text-blue-600">{customers.length}</span></p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-6 font-semibold text-gray-700">Customer</th>
                <th className="text-left p-6 font-semibold text-gray-700">Contact</th>
                <th className="text-left p-6 font-semibold text-gray-700">Location</th>
                <th className="text-left p-6 font-semibold text-gray-700">Joined</th>
                <th className="text-left p-6 font-semibold text-gray-700">Orders</th>
                <th className="text-left p-6 font-semibold text-gray-700">Total Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 transition">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl font-bold text-blue-600">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-lg">{customer.name}</p>
                        <p className="text-sm text-gray-600">ID: CUST00{customer.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="space-y-1">
                      <p className="flex items-center gap-2 text-gray-700">
                        <Mail className="w-4 h-4" /> {customer.email}
                      </p>
                      <p className="flex items-center gap-2 text-gray-700">
                        <Phone className="w-4 h-4" /> {customer.phone}
                      </p>
                    </div>
                  </td>
                  <td className="p-6">
                    <p className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-4 h-4" /> {customer.location}
                    </p>
                  </td>
                  <td className="p-6">
                    <p className="flex items-center gap-2 text-gray-700">
                      <Calendar className="w-4 h-4" /> {customer.joined}
                    </p>
                  </td>
                  <td className="p-6">
                    <p className="flex items-center gap-2 font-bold text-blue-600">
                      <ShoppingBag className="w-5 h-5" /> {customer.orders}
                    </p>
                  </td>
                  <td className="p-6">
                    <p className="text-2xl font-bold text-green-600">{customer.totalSpent}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 text-center">
        <p className="text-lg text-gray-600">More features coming soon: Customer details, order history, loyalty points...</p>
      </div>
    </div>
  );
}