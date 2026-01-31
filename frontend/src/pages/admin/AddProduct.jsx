// // src/admin/pages/AddProduct.jsx
// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { Plus, ArrowLeft, Upload, Check } from 'lucide-react';

// const categories = ['Mobiles', 'Laptops', 'Tablets', 'Gadgets', 'Accessories'];

// export default function AddProduct() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const productToEdit = location.state?.productToEdit;
//   const isEditMode = !!productToEdit;

//   const [category, setCategory] = useState(productToEdit?.category || '');
//   const [formData, setFormData] = useState({
//     name: productToEdit?.name || '',
//     brand: productToEdit?.brand || '',
//     price: productToEdit?.price || '',
//     originalPrice: productToEdit?.originalPrice || '',
//     stock: productToEdit?.stock || '',
//     description: productToEdit?.description || '',
//     badge: productToEdit?.badge || '',
//     exchangeOffer: productToEdit?.exchangeOffer || '',
//   });

//   const [specs, setSpecs] = useState(productToEdit?.specifications || {});
//   const [images, setImages] = useState([]);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSpecChange = (key, value) => {
//     setSpecs(prev => ({ ...prev, [key]: value }));
//   };

//   const handleImageChange = (e) => {
//     setImages(e.target.files);
//   };

//   const renderCategoryFields = () => {
//     const fields = {
//       Mobiles: ['ram', 'storage', 'display', 'rearCamera', 'frontCamera', 'processor', 'battery'],
//       Laptops: ['processor', 'ram', 'storage', 'display', 'graphics', 'weight', 'os'],
//       Tablets: ['processor', 'ram', 'storage', 'display', 'battery', 'weight', 'connectivity'],
//       Gadgets: ['type', 'battery', 'connectivity', 'waterResistance', 'feature'],
//       Accessories: ['compatible', 'type', 'color', 'material'],
//     };

//     const categoryFields = fields[category] || [];

//     if (!category) {
//       return <p className="text-center text-gray-500 py-10 text-lg">Select category to see fields</p>;
//     }

//     return (
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {categoryFields.map((field) => (
//           <div key={field}>
//             <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
//               {field.replace(/([A-Z])/g, ' $1').trim()}
//             </label>
//             <input
//               type="text"
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               value={specs[field] || ''}
//               onChange={(e) => handleSpecChange(field, e.target.value)}
//             />
//           </div>
//         ))}
//       </div>
//     );
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setTimeout(() => {
//       alert(isEditMode ? 'Product updated successfully!' : 'Product added successfully!');
//       navigate('/admin/products');
//     }, 1000);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4">
//       <div className="max-w-5xl mx-auto">
//         {/* Header */}
//         <div className="flex items-center gap-6 mb-10">
//           <button
//             onClick={() => navigate('/admin/products')}
//             className="p-3 hover:bg-gray-200 rounded-xl transition"
//           >
//             <ArrowLeft className="w-8 h-8" />
//           </button>
//           <div>
//             <h1 className="text-4xl font-bold text-gray-900">
//               {isEditMode ? 'Edit Product' : 'Add New Product'}
//             </h1>
//             {isEditMode && <p className="text-lg text-gray-600 mt-2">Editing: {formData.name}</p>}
//           </div>
//         </div>

//         {/* Form */}
//         <div className="bg-white rounded-2xl shadow-xl p-8">
//           <form onSubmit={handleSubmit} className="space-y-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
//                 <input name="name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" value={formData.name} onChange={handleChange} />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Brand *</label>
//                 <input name="brand" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" value={formData.brand} onChange={handleChange} />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
//               <select value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
//                 <option value="">Select Category</option>
//                 {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
//               </select>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Price ₹ *</label>
//                 <input name="price" type="number" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" value={formData.price} onChange={handleChange} />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Original Price ₹</label>
//                 <input name="originalPrice" type="number" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" value={formData.originalPrice} onChange={handleChange} />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Stock *</label>
//                 <input name="stock" type="number" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" value={formData.stock} onChange={handleChange} />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
//               <textarea name="description" rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" value={formData.description} onChange={handleChange} />
//             </div>

//             {category && (
//               <div className="bg-gray-50 p-8 rounded-xl">
//                 <h3 className="text-xl font-semibold mb-6">{category} Specifications</h3>
//                 {renderCategoryFields()}
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-3">Images</label>
//               <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 transition">
//                 <input type="file" multiple onChange={handleImageChange} className="hidden" id="img" />
//                 <label htmlFor="img" className="cursor-pointer">
//                   <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
//                   <p className="text-lg">Click to upload images</p>
//                 </label>
//                 {images.length > 0 && <p className="mt-4 text-green-600"><Check className="w-5 h-5 inline" /> {images.length} images selected</p>}
//               </div>
//             </div>

//             <div className="text-center">
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl text-lg shadow-lg"
//               >
//                 {isSubmitting ? 'Saving...' : isEditMode ? 'Update Product' : 'Add Product'}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
// src/pages/admin/AddProduct.jsx

// import React, { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { ArrowLeft, Upload, CheckCircle } from 'lucide-react';
// import { createProduct, updateProduct } from '../../services/api';

// const categories = ['Mobiles', 'Laptops', 'Tablets', 'Gadgets', 'Accessories'];

// export default function AddProduct() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const productToEdit = location.state?.productToEdit;
//   const isEditMode = !!productToEdit;

//   const [category, setCategory] = useState(productToEdit?.category || '');
//   const [formData, setFormData] = useState({
//     name: productToEdit?.name || '',
//     brand: productToEdit?.brand || '',
//     price: productToEdit?.price || '',
//     originalPrice: productToEdit?.originalPrice || '',
//     stock: productToEdit?.stock || '',
//     description: productToEdit?.description || '',
//     badge: productToEdit?.badge || '',
//     exchangeOffer: productToEdit?.exchangeOffer || '',
//   });

//   const [specs, setSpecs] = useState(productToEdit?.specifications || {});
//   const [images, setImages] = useState([]);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSpecChange = (key, value) => {
//     setSpecs(prev => ({ ...prev, [key]: value }));
//   };

//   const handleImageChange = (e) => {
//     setImages(e.target.files);
//   };

//   const renderCategoryFields = () => {
//     const fields = {
//       Mobiles: ['ram', 'storage', 'display', 'rearCamera', 'frontCamera', 'processor', 'battery'],
//       Laptops: ['processor', 'ram', 'storage', 'display', 'graphics', 'weight', 'os'],
//       Tablets: ['processor', 'ram', 'storage', 'display', 'battery', 'weight', 'connectivity'],
//       Gadgets: ['type', 'battery', 'connectivity', 'waterResistance', 'feature'],
//       Accessories: ['compatible', 'type', 'color', 'material'],
//     };

//     const categoryFields = fields[category] || [];

//     if (!category) {
//       return (
//         <div className="text-center py-12">
//           <p className="text-xl text-gray-500">Select a category to add specifications</p>
//         </div>
//       );
//     }

//     return (
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
//         {categoryFields.map((field) => (
//           <div key={field}>
//             <label className="block text-sm font-semibold text-gray-700 mb-2 capitalize">
//               {field.replace(/([A-Z])/g, ' $1').trim()} *
//             </label>
//             <input
//               type="text"
//               required
//               className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition"
//               placeholder={`Enter ${field}`}
//               value={specs[field] || ''}
//               onChange={(e) => handleSpecChange(field, e.target.value)}
//             />
//           </div>
//         ))}
//       </div>
//     );
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setError('');

//     // Validation
//     if (!formData.name || !formData.brand || !category || !formData.price || !formData.stock) {
//       setError('Please fill all required fields');
//       setIsSubmitting(false);
//       return;
//     }

//     const productData = {
//       name: formData.name.trim(),
//       brand: formData.brand.trim(),
//       category: category,
//       price: Number(formData.price),
//       originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
//       stock: Number(formData.stock),
//       description: formData.description.trim(),
//       badge: formData.badge.trim(),
//       exchangeOffer: formData.exchangeOffer ? Number(formData.exchangeOffer) : 0,
//       specifications: specs,
//       images: [] // Later image upload add చేస్తాం
//     };

//     try {
//       if (isEditMode) {
//         await updateProduct(productToEdit._id, productData);
//         alert('✅ Product updated successfully!');
//       } else {
//         await createProduct(productData);
//         alert('✅ New product added successfully!');
//       }
//       navigate('/admin/products');
//     } catch (err) {
//       setError('Failed to save product. Please try again.');
//       console.error('Save error:', err);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4">
//       <div className="max-w-5xl mx-auto">
//         {/* Header */}
//         <div className="flex items-center gap-6 mb-12">
//           <button
//             onClick={() => navigate('/admin/products')}
//             className="p-4 hover:bg-gray-100 rounded-2xl transition transform hover:scale-105"
//           >
//             <ArrowLeft className="w-8 h-8 text-gray-700" />
//           </button>
//           <div>
//             <h1 className="text-5xl font-extrabold text-gray-900">
//               {isEditMode ? 'Edit Product' : 'Add New Product'}
//             </h1>
//             {isEditMode && (
//               <p className="text-xl text-gray-600 mt-3">Editing: <span className="font-semibold">{formData.name}</span></p>
//             )}
//           </div>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-lg">
//             ⚠️ {error}
//           </div>
//         )}

//         {/* Form */}
//         <div className="bg-white rounded-3xl shadow-2xl p-10">
//           <form onSubmit={handleSubmit} className="space-y-10">
//             {/* Basic Info */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-lg font-semibold text-gray-800 mb-3">Product Name *</label>
//                 <input
//                   name="name"
//                   type="text"
//                   required
//                   placeholder="Enter product name"
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
//                   value={formData.name}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div>
//                 <label className="block text-lg font-semibold text-gray-800 mb-3">Brand *</label>
//                 <input
//                   name="brand"
//                   type="text"
//                   required
//                   placeholder="Enter brand name"
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
//                   value={formData.brand}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             {/* Category */}
//             <div>
//               <label className="block text-lg font-semibold text-gray-800 mb-3">Category *</label>
//               <select
//                 value={category}
//                 onChange={(e) => setCategory(e.target.value)}
//                 required
//                 className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
//               >
//                 <option value="">Choose Category</option>
//                 {categories.map(cat => (
//                   <option key={cat} value={cat}>{cat}</option>
//                 ))}
//               </select>
//             </div>

//             {/* Price & Stock */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//               <div>
//                 <label className="block text-lg font-semibold text-gray-800 mb-3">Selling Price ₹ *</label>
//                 <input
//                   name="price"
//                   type="number"
//                   required
//                   min="1"
//                   placeholder="69900"
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
//                   value={formData.price}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div>
//                 <label className="block text-lg font-semibold text-gray-800 mb-3">Original Price ₹</label>
//                 <input
//                   name="originalPrice"
//                   type="number"
//                   min="1"
//                   placeholder="79900"
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
//                   value={formData.originalPrice}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div>
//                 <label className="block text-lg font-semibold text-gray-800 mb-3">Stock Quantity *</label>
//                 <input
//                   name="stock"
//                   type="number"
//                   required
//                   min="1"
//                   placeholder="50"
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
//                   value={formData.stock}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             {/* Specifications */}
//             {renderCategoryFields()}

//             {/* Optional Fields */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-lg font-semibold text-gray-800 mb-3">Badge (e.g., Bestseller)</label>
//                 <input
//                   name="badge"
//                   type="text"
//                   placeholder="Bestseller, Hot Deal"
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
//                   value={formData.badge}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div>
//                 <label className="block text-lg font-semibold text-gray-800 mb-3">Exchange Offer ₹</label>
//                 <input
//                   name="exchangeOffer"
//                   type="number"
//                   placeholder="20000"
//                   className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
//                   value={formData.exchangeOffer}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             {/* Description */}
//             <div>
//               <label className="block text-lg font-semibold text-gray-800 mb-3">Description</label>
//               <textarea
//                 name="description"
//                 rows="5"
//                 placeholder="Write a detailed description..."
//                 className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition resize-none"
//                 value={formData.description}
//                 onChange={handleChange}
//               />
//             </div>

//             {/* Image Upload (Preview) */}
//             <div>
//               <label className="block text-lg font-semibold text-gray-800 mb-4">Product Images (Coming Soon)</label>
//               <div className="border-4 border-dashed border-gray-300 rounded-3xl p-12 text-center hover:border-blue-400 transition">
//                 <Upload className="w-16 h-16 mx-auto mb-6 text-gray-400" />
//                 <p className="text-xl text-gray-600 mb-2">Click to upload images</p>
//                 <p className="text-sm text-gray-500">Image upload feature coming soon with Cloudinary!</p>
//                 <input
//                   type="file"
//                   multiple
//                   accept="image/*"
//                   onChange={handleImageChange}
//                   className="hidden"
//                   id="images"
//                 />
//                 <label
//                   htmlFor="images"
//                   className="mt-6 inline-block px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl cursor-pointer transition shadow-lg"
//                 >
//                   Choose Images
//                 </label>
//                 {images.length > 0 && (
//                   <p className="mt-6 text-green-600 text-lg font-semibold">
//                     <CheckCircle className="w-8 h-8 inline mr-2" />
//                     {images.length} image(s) selected
//                   </p>
//                 )}
//               </div>
//             </div>

//             {/* Submit Button */}
//             <div className="text-center pt-8">
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-70 text-white font-extrabold text-2xl py-6 px-20 rounded-3xl shadow-2xl transition transform hover:scale-105 disabled:scale-100"
//               >
//                 {isSubmitting ? (
//                   <>Saving Product...</>
//                 ) : (
//                   <>{isEditMode ? 'Update Product' : 'Add Product'}</>
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
// src/pages/admin/AddProduct.jsx
// src/pages/admin/AddProduct.jsx
// src/pages/admin/AddProduct.jsx


import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, X, CheckCircle, AlertCircle } from 'lucide-react';
import { createProduct, updateProduct } from '../../services/api';

const categories = ['Mobiles', 'Laptops', 'Tablets', 'Gadgets', 'Accessories'];

export default function AddProduct() {
  const location = useLocation();
  const navigate = useNavigate();
  const productToEdit = location.state?.productToEdit;
  const isEditMode = !!productToEdit;

  const [category, setCategory] = useState(productToEdit?.category || '');
  const [formData, setFormData] = useState({
    name: productToEdit?.name || '',
    brand: productToEdit?.brand || '',
    price: productToEdit?.price || '',
    originalPrice: productToEdit?.originalPrice || '',
    stock: productToEdit?.stock || '',
    description: productToEdit?.description || '',
    badge: productToEdit?.badge || '',
    exchangeOffer: productToEdit?.exchangeOffer || '',
  });

  const [specs, setSpecs] = useState(productToEdit?.specifications || {});
  const [selectedImages, setSelectedImages] = useState([]);
  const [existingImages, setExistingImages] = useState(productToEdit?.images || []);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSpecChange = (key, value) => {
    setSpecs(prev => ({ ...prev, [key]: value }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 10) {
      setError('Maximum 10 images allowed');
      return;
    }
    setSelectedImages(files);
    const previews = files.map(file => URL.createObjectURL(file));
    setPreviewUrls(previews);
  };

  const removeNewImage = (index) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const renderCategoryFields = () => {
    const fields = {
      Mobiles: ['ram', 'storage', 'display', 'rearCamera', 'frontCamera', 'processor', 'battery'],
      Laptops: ['processor', 'ram', 'storage', 'display', 'graphics', 'weight', 'os'],
      Tablets: ['processor', 'ram', 'storage', 'display', 'battery', 'weight', 'connectivity'],
      Gadgets: ['type', 'battery', 'connectivity', 'waterResistance', 'feature'],
      Accessories: ['compatible', 'type', 'color', 'material'],
    };

    const categoryFields = fields[category] || [];

    if (!category) {
      return (
        <div className="text-center py-10 bg-gray-50 rounded-xl">
          <p className="text-lg text-gray-500">Select a category to add specifications</p>
        </div>
      );
    }

    return (
      <div className="bg-gray-50 p-6 rounded-xl">
        <h3 className="text-xl font-bold mb-6 text-gray-800">{category} Specifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categoryFields.map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                {field.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                placeholder={`Enter ${field}`}
                value={specs[field] || ''}
                onChange={(e) => handleSpecChange(field, e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    if (!formData.name || !formData.brand || !category || !formData.price || !formData.stock) {
      setError('Please fill all required fields');
      setIsSubmitting(false);
      return;
    }

    if (selectedImages.length === 0 && existingImages.length === 0) {
      setError('Please add at least one product image');
      setIsSubmitting(false);
      return;
    }

    const form = new FormData();
    form.append('name', formData.name.trim());
    form.append('brand', formData.brand.trim());
    form.append('category', category);
    form.append('price', formData.price);
    form.append('originalPrice', formData.originalPrice || '');
    form.append('stock', formData.stock);
    form.append('description', formData.description || '');
    form.append('badge', formData.badge || '');
    form.append('exchangeOffer', formData.exchangeOffer || 0);
    form.append('specifications', JSON.stringify(specs));

    existingImages.forEach(url => form.append('existingImages', url));
    selectedImages.forEach(image => form.append('images', image));

    try {
      if (isEditMode) {
        await updateProduct(productToEdit._id, form);
        setSuccess('Product updated successfully! 🎉');
      } else {
        await createProduct(form);
        setSuccess('Product added successfully! 🎉');
      }
      setTimeout(() => navigate('/admin/products'), 1500);
    } catch (err) {
      setError(err.message || 'Failed to save product');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-6 mb-10 bg-white rounded-2xl shadow p-6">
          <button
            onClick={() => navigate('/admin/products')}
            className="p-3 hover:bg-gray-100 rounded-xl transition"
          >
            <ArrowLeft className="w-8 h-8 text-gray-700" />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              {isEditMode ? 'Edit Product' : 'Add New Product'}
            </h1>
            {isEditMode && (
              <p className="text-lg text-gray-600 mt-2">
                Editing: <span className="font-semibold">{formData.name}</span>
              </p>
            )}
          </div>
        </div>

        {/* Messages */}
        {success && (
          <div className="mb-6 p-5 bg-green-50 border border-green-200 rounded-xl flex items-center gap-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
            <p className="text-xl font-semibold text-green-800">{success}</p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-4">
            <AlertCircle className="w-10 h-10 text-red-600" />
            <p className="text-lg font-semibold text-red-800">{error}</p>
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Enter name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Brand *</label>
                <input
                  name="brand"
                  type="text"
                  required
                  placeholder="Enter brand"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  value={formData.brand}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              >
                <option value="">Select Category</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Price & Stock */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price ₹ *</label>
                <input
                  name="price"
                  type="number"
                  required
                  min="1"
                  placeholder="69900"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Original Price ₹</label>
                <input
                  name="originalPrice"
                  type="number"
                  placeholder="79900"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={formData.originalPrice}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stock *</label>
                <input
                  name="stock"
                  type="number"
                  required
                  min="1"
                  placeholder="50"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={formData.stock}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Specifications */}
            {renderCategoryFields()}

            {/* Optional */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Badge</label>
                <input
                  name="badge"
                  type="text"
                  placeholder="Bestseller, New"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={formData.badge}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Exchange Offer ₹</label>
                <input
                  name="exchangeOffer"
                  type="number"
                  placeholder="20000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={formData.exchangeOffer}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                name="description"
                rows="4"
                placeholder="Write description..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            {/* Images */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-4">Product Images *</label>

              {/* Existing Images */}
              {isEditMode && existingImages.length > 0 && (
                <div className="mb-8">
                  <p className="text-sm font-medium text-gray-600 mb-4">Current Images</p>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {existingImages.map((url, index) => (
                      <div key={index} className="relative group">
                        <img src={url} alt="" className="w-full h-32 object-cover rounded-lg shadow" />
                        <button
                          type="button"
                          onClick={() => removeExistingImage(index)}
                          className="absolute top-1 right-1 bg-red-600 text-white p-1.5 rounded opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload New */}
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center hover:border-blue-500 transition">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="images"
                />
                <label htmlFor="images" className="cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg font-medium text-gray-700">Click to upload images</p>
                  <p className="text-sm text-gray-500 mt-2">Max 10 images</p>
                </label>
              </div>

              {/* New Preview */}
              {previewUrls.length > 0 && (
                <div className="mt-8">
                  <p className="text-sm font-medium text-gray-600 mb-4">New Images ({previewUrls.length})</p>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {previewUrls.map((url, index) => (
                      <div key={index} className="relative group">
                        <img src={url} alt="" className="w-full h-32 object-cover rounded-lg shadow" />
                        <button
                          type="button"
                          onClick={() => removeNewImage(index)}
                          className="absolute top-1 right-1 bg-red-600 text-white p-1.5 rounded opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Submit */}
            <div className="text-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting || (selectedImages.length === 0 && existingImages.length === 0)}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 px-12 rounded-xl text-lg shadow-lg transition"
              >
                {isSubmitting ? 'Saving...' : isEditMode ? 'Update Product' : 'Add Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}