import React from 'react';

export default function Settings() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Settings</h1>
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-xl text-gray-600">Admin Settings Page Coming Soon... ⚙️</p>
        <ul className="mt-8 space-y-4 text-lg">
          <li>• General Settings</li>
          <li>• Notification Preferences</li>
          <li>• Security & Privacy</li>
          <li>• Payment Gateway</li>
          <li>• Store Information</li>
        </ul>
      </div>
    </div>
  );
}