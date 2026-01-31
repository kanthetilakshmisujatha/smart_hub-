// // src/admin/pages/Products.jsx
// import React, { useState } from 'react';
// import { Edit, Trash2, Eye, Plus, AlertCircle } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const initialProducts = [
//   { id: 1, name: 'iPhone 16 128GB', category: 'Mobiles', price: 69900, stock: 48, brand: 'Apple', description: 'Latest iPhone with A18 chip', specifications: { ram: '8GB', storage: '128GB', display: '6.1 inch', processor: 'A18' } },
//   { id: 2, name: 'MacBook Air M3', category: 'Laptops', price: 114990, stock: 12, brand: 'Apple', description: 'Powerful M3 chip laptop', specifications: { processor: 'Apple M3', ram: '16GB', storage: '512GB', display: '13.6 inch' } },
//   { id: 3, name: 'Galaxy Tab S9', category: 'Tablets', price: 74999, stock: 35, brand: 'Samsung', description: 'Premium Android tablet', specifications: { processor: 'Snapdragon 8 Gen 2', ram: '12GB', storage: '256GB' } },
//   { id: 4, name: 'AirPods Pro 2', category: 'Gadgets', price: 24900, stock: 120, brand: 'Apple', description: 'Best noise cancellation', specifications: { type: 'Earbuds', battery: '30 hours', connectivity: 'Bluetooth 5.3' } },
// ];

// export default function Products() {
//   const navigate = useNavigate();
//   const [products, setProducts] = useState(initialProducts);
//   const [showDeleteModal, setShowDeleteModal] = useState(null);

//   const handleDelete = (id) => {
//     setProducts(prev => prev.filter(p => p.id !== id));
//     setShowDeleteModal(null);
//   };

//   const getStockStatus = (stock) => {
//     if (stock === 0) return { text: 'Out of Stock', color: 'bg-red-100 text-red-700' };
//     if (stock <= 15) return { text: 'Low Stock', color: 'bg-yellow-100 text-yellow-700' };
//     return { text: 'In Stock', color: 'bg-green-100 text-green-700' };
//   };

//   return (
//     <div className="p-6 min-h-screen bg-gray-50">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-10">
//         <div>
//           <h1 className="text-4xl font-bold text-gray-900">All Products</h1>
//           <p className="text-lg text-gray-600 mt-2">Total: {products.length} products</p>
//         </div>
//         <button
//           onClick={() => navigate('/admin/add-product')}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-4 shadow-lg transition"
//         >
//           <Plus className="w-6 h-6" />
//           Add New Product
//         </button>
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-100 border-b-2 border-gray-300">
//               <tr>
//                 <th className="text-left p-6 font-bold text-gray-800">Product</th>
//                 <th className="text-left p-6 font-bold text-gray-800">Category</th>
//                 <th className="text-left p-6 font-bold text-gray-800">Brand</th>
//                 <th className="text-left p-6 font-bold text-gray-800">Price</th>
//                 <th className="text-left p-6 font-bold text-gray-800">Stock</th>
//                 <th className="text-left p-6 font-bold text-gray-800">Status</th>
//                 <th className="text-center p-6 font-bold text-gray-800">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {products.map((product) => {
//                 const stockStatus = getStockStatus(product.stock);
//                 return (
//                   <tr key={product.id} className="hover:bg-gray-50 transition">
//                     <td className="p-6">
//                       <div className="flex items-center gap-4">
//                         <div className="w-14 h-14 bg-gray-200 rounded-xl flex items-center justify-center text-2xl">
//                           📱
//                         </div>
//                         <p className="font-semibold text-lg">{product.name}</p>
//                       </div>
//                     </td>
//                     <td className="p-6">
//                       <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium">
//                         {product.category}
//                       </span>
//                     </td>
//                     <td className="p-6 font-medium">{product.brand}</td>
//                     <td className="p-6 text-xl font-bold">₹{product.price.toLocaleString()}</td>
//                     <td className="p-6 font-semibold">{product.stock}</td>
//                     <td className="p-6">
//                       <span className={`px-4 py-2 rounded-full font-bold text-sm ${stockStatus.color}`}>
//                         {stockStatus.text}
//                       </span>
//                     </td>
//                     <td className="p-6">
//                       <div className="flex items-center justify-center gap-4">
//                         <button
//                           onClick={() => alert(`Viewing: ${product.name}`)}
//                           className="p-3 hover:bg-blue-50 rounded-xl transition"
//                           title="View"
//                         >
//                           <Eye className="w-5 h-5 text-blue-600" />
//                         </button>

//                         {/* EDIT - Sends data to AddProduct page */}
//                         <button
//                           onClick={() => navigate('/admin/add-product', { state: { productToEdit: product } })}
//                           className="p-3 hover:bg-green-50 rounded-xl transition"
//                           title="Edit"
//                         >
//                           <Edit className="w-5 h-5 text-green-600" />
//                         </button>

//                         <button
//                           onClick={() => setShowDeleteModal(product.id)}
//                           className="p-3 hover:bg-red-50 rounded-xl transition"
//                           title="Delete"
//                         >
//                           <Trash2 className="w-5 h-5 text-red-600" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>

//         {/* Empty State */}
//         {products.length === 0 && (
//           <div className="text-center py-20">
//             <div className="text-8xl text-gray-300 mb-6">📦</div>
//             <h3 className="text-3xl font-bold text-gray-600">No Products Yet</h3>
//             <p className="text-xl text-gray-500 mt-4">Add your first product to get started!</p>
//           </div>
//         )}
//       </div>

//       {/* Delete Modal */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md">
//             <div className="flex items-center gap-4 mb-6">
//               <AlertCircle className="w-12 h-12 text-red-600" />
//               <h3 className="text-2xl font-bold">Delete Product?</h3>
//             </div>
//             <p className="text-gray-600 mb-8">This action cannot be undone.</p>
//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={() => setShowDeleteModal(null)}
//                 className="px-6 py-3 border border-gray-300 rounded-xl font-semibold hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={() => handleDelete(showDeleteModal)}
//                 className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { Edit, Trash2, Plus, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getProducts, deleteProduct } from '../../services/api';

export default function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    const data = await getProducts();
    setProducts(data);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  const getCategoryRoute = (category) => {
    const routes = {
      Mobiles: '/mobiles',
      Laptops: '/laptops',
      Tablets: '/tablets',
      Gadgets: '/gadgets',
      Accessories: '/accessories'
    };
    return routes[category] || '/';
  };

  const handleView = (product) => {
    const route = getCategoryRoute(product.category);
    if (route === '/') {
      alert('Category page not available yet!');
      return;
    }
    navigate(route, { state: { highlightProductId: product._id } });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-2xl font-medium text-gray-600">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">All Products</h1>
          <p className="text-lg text-gray-600 mt-2">Total: <span className="font-bold text-blue-600">{products.length}</span> items</p>
        </div>
        <button
          onClick={() => navigate('/admin/add-product')}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 shadow-lg transition transform hover:scale-105"
        >
          <Plus className="w-6 h-6" /> Add New Product
        </button>
      </div>

      {/* Compact Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="text-left px-6 py-4 font-semibold text-sm uppercase text-gray-700">Product</th>
                <th className="text-left px-6 py-4 font-semibold text-sm uppercase text-gray-700">Category</th>
                <th className="text-left px-6 py-4 font-semibold text-sm uppercase text-gray-700">Price</th>
                <th className="text-center px-6 py-4 font-semibold text-sm uppercase text-gray-700">Stock</th>
                <th className="text-center px-6 py-4 font-semibold text-sm uppercase text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50 transition">
                  {/* Product Name + Image */}
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                        {product.images && product.images.length > 0 ? (
                          <img 
                            src={product.images[0]} 
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-2xl">📱</div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-base text-gray-900 line-clamp-1">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.brand}</p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-5">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                      {product.category}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-5">
                    <p className="font-bold text-lg text-gray-900">₹{product.price?.toLocaleString()}</p>
                    {product.originalPrice && (
                      <p className="text-xs text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</p>
                    )}
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-5 text-center">
                    <span className={`font-semibold text-sm ${
                      product.stock > 20 ? 'text-green-600' : 
                      product.stock > 5 ? 'text-yellow-600' : 
                      'text-red-600'
                    }`}>
                      {product.stock}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-5 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => handleView(product)}
                        className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition"
                        title="View on Site"
                      >
                        <Eye className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        onClick={() => navigate('/admin/add-product', { state: { productToEdit: product } })}
                        className="p-2 bg-green-100 hover:bg-green-200 rounded-lg transition"
                        title="Edit"
                      >
                        <Edit className="w-5 h-5 text-green-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="p-2 bg-red-100 hover:bg-red-200 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl font-medium text-gray-500">No products found</p>
            <p className="text-lg text-gray-400 mt-3">Start by adding your first product!</p>
          </div>
        )}
      </div>
    </div>
  );
}