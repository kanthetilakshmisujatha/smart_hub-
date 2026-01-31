// import React, { useState, useRef, useEffect } from "react";
// import {
//   Star,
//   Heart,
//   ShoppingCart,
//   ChevronRight,
//   X,
//   Shield,
//   Search,
//   Cable,
//   Menu,
//   ChevronDown,
// } from "lucide-react";

// // Sample Accessories Data
// const sampleAccessories = [
//   { id: 1, name: "Anker PowerCore 20000mAh Power Bank", price: 2999, originalPrice: 4999, exchangeOffer: 500, rating: 4.6, reviews: 156780, totalReviews: 18920, brand: "Anker", category: "Power Banks", badge: "Bestseller", specs: ["20000mAh Capacity", "18W Fast Charging", "Dual USB Ports", "PowerIQ Technology", "MultiProtect Safety", "Compact Design"], bankOffer: "Bank Offer", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop" },
//   { id: 2, name: "Apple Watch Ultra Sport Band (Ocean Blue)", price: 4900, originalPrice: 5900, exchangeOffer: 800, rating: 4.8, reviews: 45670, totalReviews: 5340, brand: "Apple", category: "Watch Bands", badge: "Top Rated", specs: ["Fluoroelastomer Material", "Pin-and-Tuck Closure", "Sweat Resistant", "49mm Ultra Compatible", "All-Day Comfort", "Multiple Colors"], bankOffer: "No Cost EMI", image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop" },
//   { id: 3, name: "Belkin USB-C to Lightning Cable 2m", price: 1899, originalPrice: 2499, exchangeOffer: 300, rating: 4.7, reviews: 89450, totalReviews: 12340, brand: "Belkin", category: "Cables", badge: "Hot Deal", specs: ["MFi Certified", "Fast Charging", "2m Long Cable", "Braided Design", "iPhone Compatible", "2 Year Warranty"], bankOffer: "Bank Offer", image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop" },
//   { id: 4, name: "boAt Airdopes 141 TWS Earbuds", price: 1299, originalPrice: 2990, exchangeOffer: 200, rating: 4.3, reviews: 234560, totalReviews: 28900, brand: "boAt", category: "Earphones", badge: "Value Buy", specs: ["42 Hours Playback", "ASAP Charge", "IWP Technology", "IPX4 Water Resistant", "Dual Mics ENx", "Bluetooth v5.1"], bankOffer: "Bank Offer", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop" },
//   { id: 5, name: "Spigen Rugged Armor iPhone 15 Pro Max Case", price: 1499, originalPrice: 1999, exchangeOffer: 0, rating: 4.6, reviews: 67890, totalReviews: 8920, brand: "Spigen", category: "Phone Cases", badge: "Bestseller", specs: ["Flexible TPU", "Carbon Fiber Texture", "Raised Edges", "Precise Cutouts", "Wireless Compatible", "Shock Absorption"], bankOffer: "Bank Offer", image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=400&fit=crop" },
//   { id: 6, name: "Samsung 25W Super Fast Charger", price: 1299, originalPrice: 1799, exchangeOffer: 200, rating: 4.5, reviews: 123450, totalReviews: 15670, brand: "Samsung", category: "Chargers", specs: ["25W Fast Charging", "USB-C Cable Included", "Universal Compatible", "Compact Design", "Safety Features", "1 Year Warranty"], bankOffer: "Bank Offer", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop" },
//   { id: 7, name: "Logitech M331 Silent Plus Wireless Mouse", price: 899, originalPrice: 1295, exchangeOffer: 0, rating: 4.4, reviews: 98760, totalReviews: 11230, brand: "Logitech", category: "Computer Accessories", badge: "Value Buy", specs: ["90% Noise Reduction", "2.4GHz Wireless", "24 Months Battery", "1000 DPI Tracking", "Contoured Design", "Plug-and-Play"], bankOffer: "Bank Offer", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop" },
//   { id: 8, name: "AmazonBasics USB 3.0 Hub - 4 Port", price: 699, originalPrice: 999, exchangeOffer: 0, rating: 4.3, reviews: 76540, totalReviews: 9870, brand: "AmazonBasics", category: "Computer Accessories", specs: ["4 USB 3.0 Ports", "5Gbps Transfer", "LED Indicators", "USB 2.0 Compatible", "Compact Design", "1 Year Warranty"], bankOffer: "Bank Offer", image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop" },
//   { id: 9, name: "Portronics Wireless Keyboard & Mouse Combo", price: 1199, originalPrice: 1799, exchangeOffer: 0, rating: 4.2, reviews: 54320, totalReviews: 7890, brand: "Portronics", category: "Computer Accessories", specs: ["2.4GHz Wireless", "Spill-Resistant", "Ergonomic Mouse", "Long Battery Life", "Silent Keys", "Plug-and-Play"], bankOffer: "Bank Offer", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop" },
// //   { id: 10, name: "Mi 20W Wireless Charging Pad", price: 999, originalPrice: 1499, exchangeOffer: 150, rating: 4.4, reviews: 44560, totalReviews: 5670, brand: "Mi", category: "Chargers", badge: "Hot Deal", specs: ["20W Fast Wireless", "Qi Compatible", "Object Detection", "Temperature Control", "LED Indicator", "1 Year Warranty"], bankOffer: "No Cost EMI", image: "https://images.unsplash.com/photo-1591290619762-c588836b3f39?w=400&h=400&fit=crop" },
// // ];
// ];

// // Filter Options
// const brands = ["Anker", "Apple", "Belkin", "boAt", "Spigen", "Samsung", "Logitech", "AmazonBasics", "Portronics", "Mi", "SanDisk", "Stuffcool", "JBL", "Sony"];
// const categories = ["Power Banks", "Cables", "Chargers", "Earphones", "Phone Cases", "Watch Bands", "Computer Accessories", "Storage"];

// const priceRanges = [
//   { label: "Under ₹500", min: 0, max: 500 },
//   { label: "₹500 - ₹1,000", min: 500, max: 1000 },
//   { label: "₹1,000 - ₹2,000", min: 1000, max: 2000 },
//   { label: "₹2,000 - ₹5,000", min: 2000, max: 5000 },
//   { label: "Above ₹5,000", min: 5000, max: Infinity },
// ];

// const sortOptions = [
//   { value: "popularity", label: "Popularity" },
//   { value: "lowToHigh", label: "Price -- Low to High" },
//   { value: "highToLow", label: "Price -- High to Low" },
//   { value: "newest", label: "Newest First" },
// ];

// export default function AllAccessories() {
//   const [sortBy, setSortBy] = useState("popularity");
//   const [isSortOpen, setIsSortOpen] = useState(false);
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [selectedCategories, setSelectedCategories] = useState([]);
//   const [selectedPriceRange, setSelectedPriceRange] = useState(null);
//   const [favorites, setFavorites] = useState([]);
//   const [compareList, setCompareList] = useState([]);
//   const [showMoreBrands, setShowMoreBrands] = useState(false);
//   const [isFilterOpen, setIsFilterOpen] = useState(false);

//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsSortOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const currentSortLabel = sortOptions.find((opt) => opt.value === sortBy)?.label || "Popularity";

//   const toggleArray = (prev, setPrev, value) => {
//     setPrev((p) => (p.includes(value) ? p.filter((i) => i !== value) : [...p, value]));
//   };

//   const clearAllFilters = () => {
//     setSelectedBrands([]);
//     setSelectedCategories([]);
//     setSelectedPriceRange(null);
//   };

//   const filteredAccessories = sampleAccessories
//     .filter((acc) => {
//       if (selectedBrands.length > 0 && !selectedBrands.includes(acc.brand)) return false;
//       if (selectedCategories.length > 0 && !selectedCategories.includes(acc.category)) return false;
//       if (selectedPriceRange && (acc.price < selectedPriceRange.min || acc.price > selectedPriceRange.max)) return false;
//       return true;
//     })
//     .sort((a, b) => {
//       if (sortBy === "lowToHigh") return a.price - b.price;
//       if (sortBy === "highToLow") return b.price - a.price;
//       if (sortBy === "newest") return b.id - a.id;
//       return 0;
//     });

//   const hasActiveFilters = selectedBrands.length > 0 || selectedCategories.length > 0 || selectedPriceRange !== null;
//   const activeFilterCount = selectedBrands.length + selectedCategories.length + (selectedPriceRange ? 1 : 0);

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
//         {/* Breadcrumb */}
//         <div className="flex items-center gap-2 text-sm text-gray-600 mb-6 overflow-x-auto whitespace-nowrap">
//           <span className="hover:text-blue-600 cursor-pointer">Home</span>
//           <ChevronRight className="w-4 h-4 flex-shrink-0" />
//           <span className="hover:text-blue-600 cursor-pointer">Electronics</span>
//           <ChevronRight className="w-4 h-4 flex-shrink-0" />
//           <span className="text-gray-900 font-medium">Accessories</span>
//         </div>

//         {/* Mobile Filter Button */}
//         <div className="lg:hidden mb-6">
//           <button
//             onClick={() => setIsFilterOpen(true)}
//             className="w-full flex items-center justify-center gap-3 bg-white px-6 py-4 rounded-lg shadow-sm border border-gray-300 font-medium text-gray-800"
//           >
//             <Menu className="w-5 h-5" />
//             Filters
//             {hasActiveFilters && (
//               <span className="bg-blue-600 text-white text-xs px-2.5 py-1 rounded-full ml-2">
//                 {activeFilterCount}
//               </span>
//             )}
//           </button>
//         </div>

//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Filters Sidebar */}
//           <div className={`fixed inset-0 z-50 lg:relative lg:z-auto ${isFilterOpen ? "block" : "hidden"} lg:block`}>
//             <div
//               className={`fixed inset-0 bg-black bg-opacity-50 lg:hidden ${isFilterOpen ? "block" : "hidden"}`}
//               onClick={() => setIsFilterOpen(false)}
//             />
//             <div className="bg-white h-full w-80 max-w-full overflow-y-auto fixed lg:sticky top-0 left-0 lg:top-4 lg:h-fit lg:rounded-lg shadow-lg lg:shadow-sm">
//               <div className="p-4 border-b border-gray-200 flex items-center justify-between lg:hidden">
//                 <h2 className="text-lg font-bold">Filters</h2>
//                 <button onClick={() => setIsFilterOpen(false)}>
//                   <X className="w-6 h-6" />
//                 </button>
//               </div>

//               <div className="p-6">
//                 <div className="hidden lg:flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
//                   <h2 className="text-lg font-bold">Filters</h2>
//                   {hasActiveFilters && (
//                     <button onClick={clearAllFilters} className="text-blue-600 text-sm font-medium hover:underline">
//                       CLEAR ALL
//                     </button>
//                   )}
//                 </div>

//                 {/* Active Filters Pills */}
//                 {hasActiveFilters && (
//                   <div className="mb-6 pb-4 border-b border-gray-100">
//                     <div className="flex flex-wrap gap-2">
//                       {selectedBrands.map((b) => (
//                         <button key={b} onClick={() => toggleArray(selectedBrands, setSelectedBrands, b)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{b}
//                         </button>
//                       ))}
//                       {selectedCategories.map((c) => (
//                         <button key={c} onClick={() => toggleArray(selectedCategories, setSelectedCategories, c)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{c}
//                         </button>
//                       ))}
//                       {selectedPriceRange && (
//                         <button onClick={() => setSelectedPriceRange(null)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{selectedPriceRange.label}
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 )}

//                 {/* Type (Category) */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Type</h3>
//                   <div className="space-y-3">
//                     {categories.map((cat) => (
//                       <label key={cat} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
//                         <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => toggleArray(selectedCategories, setSelectedCategories, cat)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
//                         <span className="text-sm text-gray-700">{cat}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Brand */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Brand</h3>
//                   <div className="relative mb-4">
//                     <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
//                     <input type="text" placeholder="Search Brand" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
//                   </div>
//                   <div className="space-y-3 max-h-60 overflow-y-auto">
//                     {(showMoreBrands ? brands : brands.slice(0, 8)).map((brand) => (
//                       <label key={brand} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
//                         <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleArray(selectedBrands, setSelectedBrands, brand)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
//                         <span className="text-sm text-gray-700">{brand}</span>
//                       </label>
//                     ))}
//                   </div>
//                   {brands.length > 8 && (
//                     <button onClick={() => setShowMoreBrands(!showMoreBrands)} className="text-blue-600 text-sm font-medium mt-4 hover:underline block">
//                       {showMoreBrands ? "SHOW LESS" : `${brands.length - 8} MORE`}
//                     </button>
//                   )}
//                 </div>

//                 {/* Price Range */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Price Range</h3>
//                   <div className="space-y-3">
//                     {priceRanges.map((range) => (
//                       <label key={range.label} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
//                         <input type="radio" name="priceRange" checked={selectedPriceRange?.label === range.label} onChange={() => setSelectedPriceRange(range)} className="w-4 h-4 text-blue-600 focus:ring-blue-500" />
//                         <span className="text-sm text-gray-700">{range.label}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Products Section */}
//           <div className="flex-1">
//             {/* Header */}
//             <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
//                 <div className="text-center lg:text-left">
//                   <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Mobile & Electronics Accessories</h1>
//                   <p className="text-sm text-gray-600 mt-2">
//                     Showing 1–{filteredAccessories.length} of {sampleAccessories.length} products
//                   </p>
//                 </div>

//                 {/* Sort Dropdown */}
//                 <div ref={dropdownRef} className="relative w-full lg:w-auto">
//                   <span className="block text-sm font-medium text-gray-700 mb-2 text-center lg:text-right">Sort By</span>
//                   <button
//                     onClick={() => setIsSortOpen(!isSortOpen)}
//                     className="w-full lg:w-64 flex items-center justify-between bg-white border border-gray-300 rounded-lg px-5 py-3 text-sm font-medium text-gray-900 hover:border-gray-400 focus:outline-none focus:border-blue-500 transition-shadow shadow-sm"
//                   >
//                     <span className="truncate">{currentSortLabel}</span>
//                     <ChevronDown className={`w-4 h-4 ml-3 transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
//                   </button>
//                   {isSortOpen && (
//                     <div className="absolute right-0 lg:right-0 mt-2 w-full lg:w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-30">
//                       <div className="py-2">
//                         {sortOptions.map((opt) => (
//                           <button
//                             key={opt.value}
//                             onClick={() => { setSortBy(opt.value); setIsSortOpen(false); }}
//                             className={`w-full text-left px-5 py-3 text-sm hover:bg-gray-100 transition ${sortBy === opt.value ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-700"}`}
//                           >
//                             {opt.label}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Product Cards - Flipkart Style */}
//             <div className="space-y-6">
//               {filteredAccessories.map((acc) => (
//                 <div key={acc.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100">
//                   <div className="p-4 sm:p-6">
//                     <div className="flex flex-col sm:flex-row gap-6">
//                       {/* Image Section */}
//                       <div className="relative w-full sm:w-56 md:w-64 flex-shrink-0">
//                         <div className="aspect-square relative bg-gray-50 rounded-lg overflow-hidden">
//                           {acc.badge && (
//                             <div className={`absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
//                               acc.badge === "Bestseller" ? "bg-orange-500" :
//                               acc.badge === "Top Rated" ? "bg-green-600" :
//                               acc.badge === "Hot Deal" ? "bg-red-600" : "bg-blue-600"
//                             }`}>
//                               {acc.badge}
//                             </div>
//                           )}
//                           <button
//                             onClick={() => toggleArray(favorites, setFavorites, acc.id)}
//                             className="absolute top-3 right-3 z-20 bg-white p-2.5 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all"
//                           >
//                             <Heart className={`w-5 h-5 transition-colors ${favorites.includes(acc.id) ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
//                           </button>
//                           <img 
//                             src={acc.image} 
//                             alt={acc.name} 
//                             className="w-full h-full object-contain p-6" 
//                           />
//                         </div>
//                         <div className="mt-4 flex items-center justify-center gap-2">
//                           <input 
//                             type="checkbox" 
//                             checked={compareList.includes(acc.id)} 
//                             onChange={() => toggleArray(compareList, setCompareList, acc.id)} 
//                             className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" 
//                           />
//                           <span className="text-sm text-gray-600 font-medium">Add to Compare</span>
//                         </div>
//                       </div>

//                       {/* Content Section */}
//                       <div className="flex-1 flex flex-col justify-between">
//                         <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 flex-1">
//                           {/* Title, Category Tag, Rating, Specs */}
//                           <div className="flex-1">
//                             <div className="flex items-start justify-between mb-4">
//                               <h2 className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer line-clamp-2 transition-colors">
//                                 {acc.name}
//                               </h2>
//                               <span className="px-3 py-1.5 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full whitespace-nowrap">
//                                 {acc.category}
//                               </span>
//                             </div>

//                             <div className="flex items-center gap-4 mb-5">
//                               <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow-sm">
//                                 {acc.rating} <Star className="w-4 h-4 fill-white ml-1.5" />
//                               </div>
//                               <span className="text-sm text-gray-600 font-medium">
//                                 {acc.reviews.toLocaleString()} Ratings • {acc.totalReviews.toLocaleString()} Reviews
//                               </span>
//                             </div>

//                             <ul className="space-y-2.5 text-sm text-gray-700">
//                               {acc.specs.map((spec, idx) => (
//                                 <li key={idx} className="flex items-start gap-3">
//                                   <span className="text-gray-500 mt-0.5">•</span>
//                                   <span>{spec}</span>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>

//                           {/* Price & Buttons */}
//                           <div className="w-full lg:w-80 flex flex-col">
//                             <div className="mb-5">
//                               <div className="flex items-center gap-3 mb-2">
//                                 <div className="text-3xl font-bold text-gray-900">
//                                   ₹{acc.price.toLocaleString()}
//                                 </div>
//                                 <div className="flex items-center">
//                                   <Shield className="w-5 h-5 text-blue-600" />
//                                   <span className="text-sm text-gray-600 ml-1 font-medium">Assured</span>
//                                 </div>
//                               </div>
//                               <div className="flex items-center gap-3">
//                                 <span className="text-base text-gray-500 line-through">
//                                   ₹{acc.originalPrice.toLocaleString()}
//                                 </span>
//                                 <span className="text-lg font-bold text-green-600">
//                                   {Math.round(((acc.originalPrice - acc.price) / acc.originalPrice) * 100)}% off
//                                 </span>
//                               </div>
//                             </div>

//                             <div className="space-y-3 mb-6">
//                               {acc.exchangeOffer > 0 && (
//                                 <p className="text-sm text-green-700 font-medium">
//                                   Upto ₹{acc.exchangeOffer.toLocaleString()} Off on Exchange
//                                 </p>
//                               )}
//                               <div className="inline-flex items-center bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
//                                 {acc.bankOffer}
//                               </div>
//                             </div>

//                             <div className="space-y-3">
//                               <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg transition shadow-md">
//                                 Buy Now
//                               </button>
//                               <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3.5 rounded-lg transition shadow-md flex items-center justify-center gap-3">
//                                 <ShoppingCart className="w-5 h-5" />
//                                 Add to Cart
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* No Results */}
//             {filteredAccessories.length === 0 && (
//               <div className="bg-white rounded-xl shadow-sm p-12 sm:p-20 text-center">
//                 <Cable className="w-32 h-32 text-gray-300 mx-auto mb-6" />
//                 <h3 className="text-3xl font-bold text-gray-900 mb-3">No accessories found</h3>
//                 <p className="text-gray-600 mb-8 max-w-md mx-auto">Try adjusting your filters to see more products</p>
//                 <button onClick={clearAllFilters} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition">
//                   Clear All Filters
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// src/pages/accessories/AllAccessories.jsx
import React, { useState, useRef, useEffect } from "react";
import {
  Star,
  Heart,
  ShoppingCart,
  ChevronRight,
  X,
  Shield,
  Search,
  Cable,
  Menu,
  ChevronDown,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { getProducts } from '../../services/api'; // Backend connection

// Filter Options - same as your original
const brands = ["Anker", "Apple", "Belkin", "boAt", "Spigen", "Samsung", "Logitech", "AmazonBasics", "Portronics", "Mi", "SanDisk", "Stuffcool", "JBL", "Sony"];
const categories = ["Power Banks", "Cables", "Chargers", "Earphones", "Phone Cases", "Watch Bands", "Computer Accessories", "Storage"];

const priceRanges = [
  { label: "Under ₹500", min: 0, max: 500 },
  { label: "₹500 - ₹1,000", min: 500, max: 1000 },
  { label: "₹1,000 - ₹2,000", min: 1000, max: 2000 },
  { label: "₹2,000 - ₹5,000", min: 2000, max: 5000 },
  { label: "Above ₹5,000", min: 5000, max: Infinity },
];

const sortOptions = [
  { value: "popularity", label: "Popularity" },
  { value: "lowToHigh", label: "Price -- Low to High" },
  { value: "highToLow", label: "Price -- High to Low" },
  { value: "newest", label: "Newest First" },
];

export default function AllAccessories() {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sortBy, setSortBy] = useState("popularity");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [showMoreBrands, setShowMoreBrands] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Load live accessories from backend
  useEffect(() => {
    const fetchAccessories = async () => {
      setLoading(true);
      try {
        const data = await getProducts('Accessories');
        setProducts(data);
      } catch (err) {
        console.error('Failed to load accessories:', err);
        setProducts([]);
      }
      setLoading(false);
    };
    fetchAccessories();
  }, []);

  // Highlight product from admin view
  useEffect(() => {
    if (location.state?.highlightProductId && products.length > 0) {
      const timer = setTimeout(() => {
        const el = document.getElementById(location.state.highlightProductId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.add('ring-4', 'ring-blue-500', 'animate-pulse');
          setTimeout(() => el.classList.remove('animate-pulse'), 3000);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [location.state, products]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentSortLabel = sortOptions.find((opt) => opt.value === sortBy)?.label || "Popularity";

  const toggleArray = (prev, setPrev, value) => {
    setPrev((p) => (p.includes(value) ? p.filter((i) => i !== value) : [...p, value]));
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedCategories([]);
    setSelectedPriceRange(null);
  };

  const filteredAccessories = products
    .filter((acc) => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(acc.brand)) return false;
      // For accessories, category might be in specifications or separate field
      if (selectedCategories.length > 0) {
        const accCategory = acc.specifications?.type || acc.specifications?.compatible || acc.category || '';
        if (!selectedCategories.some(cat => accCategory.includes(cat))) return false;
      }
      if (selectedPriceRange && (acc.price < selectedPriceRange.min || acc.price > selectedPriceRange.max)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "lowToHigh") return a.price - b.price;
      if (sortBy === "highToLow") return b.price - a.price;
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  const hasActiveFilters = selectedBrands.length > 0 || selectedCategories.length > 0 || selectedPriceRange !== null;
  const activeFilterCount = selectedBrands.length + selectedCategories.length + (selectedPriceRange ? 1 : 0);

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Cable className="w-24 h-24 text-gray-400 mx-auto mb-6 animate-pulse" />
          <p className="text-2xl font-bold text-gray-700">Loading Accessories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6 overflow-x-auto whitespace-nowrap">
          <span className="hover:text-blue-600 cursor-pointer">Home</span>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="hover:text-blue-600 cursor-pointer">Electronics</span>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-gray-900 font-medium">Accessories</span>
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="w-full flex items-center justify-center gap-3 bg-white px-6 py-4 rounded-lg shadow-sm border border-gray-300 font-medium text-gray-800"
          >
            <Menu className="w-5 h-5" />
            Filters
            {hasActiveFilters && (
              <span className="bg-blue-600 text-white text-xs px-2.5 py-1 rounded-full ml-2">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Your Original Style */}
          <div className={`fixed inset-0 z-50 lg:relative lg:z-auto ${isFilterOpen ? "block" : "hidden"} lg:block`}>
            <div
              className={`fixed inset-0 bg-black bg-opacity-50 lg:hidden ${isFilterOpen ? "block" : "hidden"}`}
              onClick={() => setIsFilterOpen(false)}
            />
            <div className="bg-white h-full w-80 max-w-full overflow-y-auto fixed lg:sticky top-0 left-0 lg:top-4 lg:h-fit lg:rounded-lg shadow-lg lg:shadow-sm">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between lg:hidden">
                <h2 className="text-lg font-bold">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6">
                <div className="hidden lg:flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                  <h2 className="text-lg font-bold">Filters</h2>
                  {hasActiveFilters && (
                    <button onClick={clearAllFilters} className="text-blue-600 text-sm font-medium hover:underline">
                      CLEAR ALL
                    </button>
                  )}
                </div>

                {/* Active Filters Pills */}
                {hasActiveFilters && (
                  <div className="mb-6 pb-4 border-b border-gray-100">
                    <div className="flex flex-wrap gap-2">
                      {selectedBrands.map((b) => (
                        <button key={b} onClick={() => toggleArray(selectedBrands, setSelectedBrands, b)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{b}
                        </button>
                      ))}
                      {selectedCategories.map((c) => (
                        <button key={c} onClick={() => toggleArray(selectedCategories, setSelectedCategories, c)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{c}
                        </button>
                      ))}
                      {selectedPriceRange && (
                        <button onClick={() => setSelectedPriceRange(null)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{selectedPriceRange.label}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Type (Category) */}
                <div className="mb-8">
                  <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Type</h3>
                  <div className="space-y-3">
                    {categories.map((cat) => (
                      <label key={cat} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => toggleArray(selectedCategories, setSelectedCategories, cat)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                        <span className="text-sm text-gray-700">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Brand */}
                <div className="mb-8">
                  <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Brand</h3>
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder="Search Brand" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
                  </div>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {(showMoreBrands ? brands : brands.slice(0, 8)).map((brand) => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleArray(selectedBrands, setSelectedBrands, brand)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                        <span className="text-sm text-gray-700">{brand}</span>
                      </label>
                    ))}
                  </div>
                  {brands.length > 8 && (
                    <button onClick={() => setShowMoreBrands(!showMoreBrands)} className="text-blue-600 text-sm font-medium mt-4 hover:underline block">
                      {showMoreBrands ? "SHOW LESS" : `${brands.length - 8} MORE`}
                    </button>
                  )}
                </div>

                {/* Price Range */}
                <div className="mb-8">
                  <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Price Range</h3>
                  <div className="space-y-3">
                    {priceRanges.map((range) => (
                      <label key={range.label} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="radio" name="priceRange" checked={selectedPriceRange?.label === range.label} onChange={() => setSelectedPriceRange(range)} className="w-4 h-4 text-blue-600 focus:ring-blue-500" />
                        <span className="text-sm text-gray-700">{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section - Your Original Card Style */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="text-center lg:text-left">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Mobile & Electronics Accessories</h1>
                  <p className="text-sm text-gray-600 mt-2">
                    Showing 1–{filteredAccessories.length} of {products.length} products
                  </p>
                </div>

                <div ref={dropdownRef} className="relative w-full lg:w-auto">
                  <span className="block text-sm font-medium text-gray-700 mb-2 text-center lg:text-right">Sort By</span>
                  <button
                    onClick={() => setIsSortOpen(!isSortOpen)}
                    className="w-full lg:w-64 flex items-center justify-between bg-white border border-gray-300 rounded-lg px-5 py-3 text-sm font-medium text-gray-900 hover:border-gray-400 focus:outline-none focus:border-blue-500 transition-shadow shadow-sm"
                  >
                    <span className="truncate">{currentSortLabel}</span>
                    <ChevronDown className={`w-4 h-4 ml-3 transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isSortOpen && (
                    <div className="absolute right-0 lg:right-0 mt-2 w-full lg:w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-30">
                      <div className="py-2">
                        {sortOptions.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => { setSortBy(opt.value); setIsSortOpen(false); }}
                            className={`w-full text-left px-5 py-3 text-sm hover:bg-gray-100 transition ${sortBy === opt.value ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-700"}`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Product Cards - Your Original Style Preserved */}
            <div className="space-y-6">
              {filteredAccessories.map((acc) => (
                <div key={acc._id} id={acc._id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100">
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Image Section */}
                      <div className="relative w-full sm:w-56 md:w-64 flex-shrink-0">
                        <div className="aspect-square relative bg-gray-50 rounded-lg overflow-hidden">
                          {acc.badge && (
                            <div className={`absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
                              acc.badge === "Bestseller" ? "bg-orange-500" :
                              acc.badge === "Top Rated" ? "bg-green-600" :
                              acc.badge === "Hot Deal" ? "bg-red-600" : "bg-blue-600"
                            }`}>
                              {acc.badge}
                            </div>
                          )}
                          <button
                            onClick={() => toggleArray(favorites, setFavorites, acc._id)}
                            className="absolute top-3 right-3 z-20 bg-white p-2.5 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all"
                          >
                            <Heart className={`w-5 h-5 transition-colors ${favorites.includes(acc._id) ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
                          </button>
                          <img 
                            src={acc.images?.[0] || "https://via.placeholder.com/400x400?text=No+Image"} 
                            alt={acc.name} 
                            className="w-full h-full object-contain p-6" 
                          />
                        </div>
                        <div className="mt-4 flex items-center justify-center gap-2">
                          <input 
                            type="checkbox" 
                            checked={compareList.includes(acc._id)} 
                            onChange={() => toggleArray(compareList, setCompareList, acc._id)} 
                            className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" 
                          />
                          <span className="text-sm text-gray-600 font-medium">Add to Compare</span>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 flex-1">
                          {/* Title, Category Tag, Rating, Specs */}
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer line-clamp-2 transition-colors">
                                {acc.name}
                              </h2>
                              <span className="px-3 py-1.5 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full whitespace-nowrap">
                                {acc.specifications?.type || acc.specifications?.compatible || "Accessory"}
                              </span>
                            </div>

                            <div className="flex items-center gap-4 mb-5">
                              <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow-sm">
                                {acc.rating || 4.5} <Star className="w-4 h-4 fill-white ml-1.5" />
                              </div>
                              <span className="text-sm text-gray-600 font-medium">
                                1,234 Ratings • 567 Reviews
                              </span>
                            </div>

                            <ul className="space-y-2.5 text-sm text-gray-700">
                              {acc.specifications ? (
                                <>
                                  {acc.specifications.type && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{acc.specifications.type}</span></li>}
                                  {acc.specifications.compatible && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>Compatible with {acc.specifications.compatible}</span></li>}
                                  {acc.specifications.color && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>Color: {acc.specifications.color}</span></li>}
                                  {acc.specifications.material && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>Material: {acc.specifications.material}</span></li>}
                                </>
                              ) : (
                                <li className="text-gray-500 italic">Specifications coming soon</li>
                              )}
                            </ul>
                          </div>

                          {/* Price & Buttons */}
                          <div className="w-full lg:w-80 flex flex-col">
                            <div className="mb-5">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="text-3xl font-bold text-gray-900">
                                  ₹{acc.price?.toLocaleString()}
                                </div>
                                <div className="flex items-center">
                                  <Shield className="w-5 h-5 text-blue-600" />
                                  <span className="text-sm text-gray-600 ml-1 font-medium">Assured</span>
                                </div>
                              </div>
                              {acc.originalPrice && (
                                <div className="flex items-center gap-3">
                                  <span className="text-base text-gray-500 line-through">
                                    ₹{acc.originalPrice.toLocaleString()}
                                  </span>
                                  <span className="text-lg font-bold text-green-600">
                                    {Math.round(((acc.originalPrice - acc.price) / acc.originalPrice) * 100)}% off
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="space-y-3 mb-6">
                              {acc.exchangeOffer > 0 && (
                                <p className="text-sm text-green-700 font-medium">
                                  Upto ₹{acc.exchangeOffer.toLocaleString()} Off on Exchange
                                </p>
                              )}
                              <div className="inline-flex items-center bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
                                {acc.bankOffer || "Bank Offers Available"}
                              </div>
                            </div>

                            <div className="space-y-3">
                              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg transition shadow-md">
                                Buy Now
                              </button>
                              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3.5 rounded-lg transition shadow-md flex items-center justify-center gap-3">
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredAccessories.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 sm:p-20 text-center">
                <Cable className="w-32 h-32 text-gray-300 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-gray-900 mb-3">No accessories found</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">Try adjusting your filters to see more products</p>
                <button onClick={clearAllFilters} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition">
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}