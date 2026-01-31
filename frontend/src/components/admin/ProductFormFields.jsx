// src/admin/components/ProductFormFields.jsx
import React from 'react';

export default function ProductFormFields({ category, specs, onSpecChange }) {
  const fields = {
    Mobiles: [
      { key: 'ram', label: 'RAM (e.g. 8GB)' },
      { key: 'storage', label: 'Storage (e.g. 128GB)' },
      { key: 'display', label: 'Display' },
      { key: 'rearCamera', label: 'Rear Camera' },
      { key: 'frontCamera', label: 'Front Camera' },
      { key: 'processor', label: 'Processor' },
      { key: 'battery', label: 'Battery' },
    ],
    Laptops: [
      { key: 'processor', label: 'Processor' },
      { key: 'ram', label: 'RAM' },
      { key: 'storage', label: 'Storage' },
      { key: 'display', label: 'Display' },
      { key: 'graphics', label: 'Graphics Card' },
      { key: 'weight', label: 'Weight' },
      { key: 'os', label: 'Operating System' },
    ],
    Tablets: [
      { key: 'processor', label: 'Processor' },
      { key: 'ram', label: 'RAM' },
      { key: 'storage', label: 'Storage' },
      { key: 'display', label: 'Display' },
      { key: 'battery', label: 'Battery' },
      { key: 'weight', label: 'Weight' },
    ],
    Gadgets: [
      { key: 'type', label: 'Type (e.g. Earbuds, Watch)' },
      { key: 'battery', label: 'Battery Life' },
      { key: 'connectivity', label: 'Connectivity' },
      { key: 'waterResistance', label: 'Water Resistance' },
    ],
    Accessories: [
      { key: 'compatible', label: 'Compatible With' },
      { key: 'type', label: 'Type' },
      { key: 'color', label: 'Color' },
      { key: 'material', label: 'Material' },
    ],
  };

  const categoryFields = fields[category] || [];

  if (categoryFields.length === 0) {
    return <p className="text-gray-500 py-8">Select a category to see specific fields</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {categoryFields.map((field) => (
        <input
          key={field.key}
          placeholder={field.label}
          className="input"
          value={specs[field.key] || ''}
          onChange={(e) => onSpecChange(field.key, e.target.value)}
        />
      ))}
    </div>
  );
}