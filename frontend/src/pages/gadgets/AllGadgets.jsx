// import React, { useState, useRef, useEffect } from "react";
// import {
//   Star,
//   Heart,
//   ShoppingCart,
//   ChevronRight,
//   X,
//   Shield,
//   Search,
//   Zap,
//   Menu,
//   ChevronDown,
// } from "lucide-react";

// // Sample Gadgets Data

// const sampleGadgets = [

//   {

//     id: 1,

//     name: "Apple AirPods Pro (2nd Generation) with MagSafe Charging Case",

//     price: 24900,

//     originalPrice: 26900,

//     exchangeOffer: 3000,

//     rating: 4.7,

//     reviews: 89450,

//     totalReviews: 8340,

//     brand: "Apple",

//     category: "Audio",

//     badge: "Bestseller",

//     specs: [

//       "Active Noise Cancellation",

//       "Adaptive Transparency",

//       "Personalized Spatial Audio",

//       "Up to 6 Hours Listening Time",

//       "MagSafe Charging Case",

//       "IPX4 Sweat & Water Resistant"

//     ],

//     bankOffer: "Bank Offer",

//     image: "https://www.apple.com/newsroom/images/product/airpods/standard/Apple-AirPods-Pro-2nd-gen-hero-220907.jpg.landing-big_2x.jpg",

//   },



//   {

//     id: 2,

//     name: "Samsung Galaxy Watch 6 Classic (43mm, Bluetooth + LTE)",

//     price: 34999,

//     originalPrice: 41999,

//     exchangeOffer: 5000,

//     rating: 4.6,

//     reviews: 42870,

//     totalReviews: 3890,

//     brand: "Samsung",

//     category: "Wearables",

//     badge: "Top Rated",

//     specs: [

//       "1.3 inch Super AMOLED Display",

//       "Exynos W930 Processor",

//       "2 GB RAM, 16 GB Storage",

//       "Heart Rate & Sleep Tracking",

//       "5ATM Water Resistant",

//       "Up to 40 Hours Battery Life"

//     ],

//     bankOffer: "No Cost EMI",

//     image: "https://image-us.samsung.com/SamsungUS/home/mobile/wearables/sm-r955uzblack/SM-R955UZblack1.jpg?$product-details-jpg$",

//   },



//   {

//     id: 3,

//     name: "GoPro HERO 12 Black - Waterproof Action Camera with 5.3K60",

//     price: 42999,

//     originalPrice: 49999,

//     exchangeOffer: 6000,

//     rating: 4.8,

//     reviews: 28900,

//     totalReviews: 2450,

//     brand: "GoPro",

//     category: "Camera",

//     badge: "Hot Deal",

//     specs: [

//       "5.3K60 + 4K120 Video",

//       "27MP Photos",

//       "HyperSmooth 6.0 Stabilization",

//       "10m Waterproof",

//       "HDR Video & Photos",

//       "8x Slo-Mo at 2.7K"

//     ],

//     bankOffer: "Bank Offer",

//     image: "https://www.bhphotovideo.com/images/fb/gopro_chdhx_121_cn_hero12_black_action_camera_1781065.jpg",

//   },



//   {

//     id: 4,

//     name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",

//     price: 29990,

//     originalPrice: 34990,

//     exchangeOffer: 4000,

//     rating: 4.7,

//     reviews: 56780,

//     totalReviews: 6890,

//     brand: "Sony",

//     category: "Audio",

//     badge: "Bestseller",

//     specs: [

//       "Industry Leading Noise Cancellation",

//       "30 Hours Battery Life",

//       "Multipoint Connection",

//       "Premium Sound Quality",

//       "Speak-to-Chat Technology",

//       "360 Reality Audio"

//     ],

//     bankOffer: "Bank Offer",

//     image: "https://m.media-amazon.com/images/I/71FVbY6DBGL._AC_UF894,1000_QL80_.jpg",

//   },



//   {

//     id: 5,

//     name: "DJI Mini 3 Pro - Lightweight Foldable Camera Drone",

//     price: 59999,

//     originalPrice: 69999,

//     exchangeOffer: 8000,

//     rating: 4.8,

//     reviews: 19870,

//     totalReviews: 1560,

//     brand: "DJI",

//     category: "Camera",

//     badge: "Top Rated",

//     specs: [

//       "4K/60fps HDR Video",

//       "48MP Photos",

//       "34 Minutes Flight Time",

//       "True Vertical Shooting",

//       "Advanced Safety Features",

//       "Weighs Less Than 249g"

//     ],

//     bankOffer: "No Cost EMI",

//     image: "https://m.media-amazon.com/images/I/61Y1P6uIRFL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",

//   },



//   {

//     id: 9,

//     name: "Logitech MX Master 3S Wireless Performance Mouse",

//     price: 9999,

//     originalPrice: 12999,

//     exchangeOffer: 1000,

//     rating: 4.7,

//     reviews: 38900,

//     totalReviews: 4560,

//     brand: "Logitech",

//     category: "Accessories",

//     badge: "Top Rated",

//     specs: [

//       "8K DPI Sensor",

//       "Quiet Clicks - 90% Noise Reduction",

//       "Multi-Device & Multi-OS",

//       "70 Days Battery Life",

//       "USB-C Quick Charging",

//       "MagSpeed Electromagnetic Scrolling"

//     ],

//     bankOffer: "No Cost EMI",

//     image: "https://content.abt.com/image.php/logitech-mouse-910006556-top-view.jpg?image=/images/products/BDP_Images/logitech-mouse-910006556-top-view.jpg&canvas=1&width=750&height=550",

//   },



// ];
// // Filter Options
// const brands = ["Apple", "Samsung", "Sony", "GoPro", "DJI", "Logitech", "JBL", "Bose", "Anker", "Fitbit", "Ring"];
// const categories = ["Audio", "Wearables", "Camera", "Smart Home", "Accessories", "Charging"];

// const priceRanges = [
//   { label: "Under ₹5,000", min: 0, max: 5000 },
//   { label: "₹5,000 - ₹10,000", min: 5000, max: 10000 },
//   { label: "₹10,000 - ₹20,000", min: 10000, max: 20000 },
//   { label: "₹20,000 - ₹40,000", min: 20000, max: 40000 },
//   { label: "Above ₹40,000", min: 40000, max: Infinity },
// ];

// const sortOptions = [
//   { value: "popularity", label: "Popularity" },
//   { value: "lowToHigh", label: "Price -- Low to High" },
//   { value: "highToLow", label: "Price -- High to Low" },
//   { value: "newest", label: "Newest First" },
// ];

// export default function AllGadgets() {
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

//   const filteredGadgets = sampleGadgets
//     .filter((g) => {
//       if (selectedBrands.length > 0 && !selectedBrands.includes(g.brand)) return false;
//       if (selectedCategories.length > 0 && !selectedCategories.includes(g.category)) return false;
//       if (selectedPriceRange && (g.price < selectedPriceRange.min || g.price > selectedPriceRange.max)) return false;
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
//           <span className="text-gray-900 font-medium">Gadgets & Accessories</span>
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

//                 {/* Active Filters */}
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
//                   <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Gadgets & Accessories</h1>
//                   <p className="text-sm text-gray-600 mt-2">
//                     Showing 1–{filteredGadgets.length} of {sampleGadgets.length} products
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

//             {/* Product Cards - Flipkart Style (Clean & Responsive) */}
//             <div className="space-y-6">
//               {filteredGadgets.map((g) => (
//                 <div key={g.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100">
//                   <div className="p-4 sm:p-6">
//                     <div className="flex flex-col sm:flex-row gap-6">
//                       {/* Image Section */}
//                       <div className="relative w-full sm:w-56 md:w-64 flex-shrink-0">
//                         <div className="aspect-square relative bg-gray-50 rounded-lg overflow-hidden">
//                           {g.badge && (
//                             <div className={`absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
//                               g.badge === "Bestseller" ? "bg-orange-500" :
//                               g.badge === "Top Rated" ? "bg-green-600" :
//                               g.badge === "Hot Deal" ? "bg-red-600" : "bg-blue-600"
//                             }`}>
//                               {g.badge}
//                             </div>
//                           )}
//                           <button
//                             onClick={() => toggleArray(favorites, setFavorites, g.id)}
//                             className="absolute top-3 right-3 z-20 bg-white p-2.5 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all"
//                           >
//                             <Heart className={`w-5 h-5 transition-colors ${favorites.includes(g.id) ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
//                           </button>
//                           <img 
//                             src={g.image} 
//                             alt={g.name} 
//                             className="w-full h-full object-contain p-6" 
//                           />
//                         </div>
//                         <div className="mt-4 flex items-center justify-center gap-2">
//                           <input 
//                             type="checkbox" 
//                             checked={compareList.includes(g.id)} 
//                             onChange={() => toggleArray(compareList, setCompareList, g.id)} 
//                             className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" 
//                           />
//                           <span className="text-sm text-gray-600 font-medium">Add to Compare</span>
//                         </div>
//                       </div>

//                       {/* Content Section */}
//                       <div className="flex-1 flex flex-col justify-between">
//                         <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 flex-1">
//                           {/* Title, Rating, Specs */}
//                           <div className="flex-1">
//                             <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer line-clamp-2 transition-colors">
//                               {g.name}
//                             </h2>
//                             <div className="flex items-center gap-4 mb-5">
//                               <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow-sm">
//                                 {g.rating} <Star className="w-4 h-4 fill-white ml-1.5" />
//                               </div>
//                               <span className="text-sm text-gray-600 font-medium">
//                                 {g.reviews.toLocaleString()} Ratings • {g.totalReviews.toLocaleString()} Reviews
//                               </span>
//                             </div>
//                             <ul className="space-y-2.5 text-sm text-gray-700">
//                               {g.specs.map((spec, idx) => (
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
//                                   ₹{g.price.toLocaleString()}
//                                 </div>
//                                 <div className="flex items-center">
//                                   <Shield className="w-5 h-5 text-blue-600" />
//                                   <span className="text-sm text-gray-600 ml-1 font-medium">Assured</span>
//                                 </div>
//                               </div>
//                               <div className="flex items-center gap-3">
//                                 <span className="text-base text-gray-500 line-through">
//                                   ₹{g.originalPrice.toLocaleString()}
//                                 </span>
//                                 <span className="text-lg font-bold text-green-600">
//                                   {Math.round(((g.originalPrice - g.price) / g.originalPrice) * 100)}% off
//                                 </span>
//                               </div>
//                             </div>

//                             <div className="space-y-3 mb-6">
//                               {g.exchangeOffer > 0 && (
//                                 <p className="text-sm text-green-700 font-medium">
//                                   Upto ₹{g.exchangeOffer.toLocaleString()} Off on Exchange
//                                 </p>
//                               )}
//                               <div className="inline-flex items-center bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
//                                 {g.bankOffer}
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
//             {filteredGadgets.length === 0 && (
//               <div className="bg-white rounded-xl shadow-sm p-12 sm:p-20 text-center">
//                 <Zap className="w-32 h-32 text-gray-300 mx-auto mb-6" />
//                 <h3 className="text-3xl font-bold text-gray-900 mb-3">No gadgets found</h3>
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
// src/pages/gadgets/AllGadgets.jsx
import React, { useState, useRef, useEffect } from "react";
import {
  Star,
  Heart,
  ShoppingCart,
  ChevronRight,
  X,
  Shield,
  Search,
  Zap,
  Menu,
  ChevronDown,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { getProducts } from '../../services/api'; // Backend connection

// Filter Options - same as your original
const brands = ["Apple", "Samsung", "Sony", "GoPro", "DJI", "Logitech", "JBL", "Bose", "Anker", "Fitbit", "Ring"];
const categories = ["Audio", "Wearables", "Camera", "Smart Home", "Accessories", "Charging"];

const priceRanges = [
  { label: "Under ₹5,000", min: 0, max: 5000 },
  { label: "₹5,000 - ₹10,000", min: 5000, max: 10000 },
  { label: "₹10,000 - ₹20,000", min: 10000, max: 20000 },
  { label: "₹20,000 - ₹40,000", min: 20000, max: 40000 },
  { label: "Above ₹40,000", min: 40000, max: Infinity },
];

const sortOptions = [
  { value: "popularity", label: "Popularity" },
  { value: "lowToHigh", label: "Price -- Low to High" },
  { value: "highToLow", label: "Price -- High to Low" },
  { value: "newest", label: "Newest First" },
];

export default function AllGadgets() {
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

  // Load live gadgets from backend
  useEffect(() => {
    const fetchGadgets = async () => {
      setLoading(true);
      try {
        const data = await getProducts('Gadgets');
        setProducts(data);
      } catch (err) {
        console.error('Failed to load gadgets:', err);
        setProducts([]);
      }
      setLoading(false);
    };
    fetchGadgets();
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

  const filteredGadgets = products
    .filter((g) => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(g.brand)) return false;
      // For gadgets, category might be in specifications.type or separate
      if (selectedCategories.length > 0) {
        const gadgetCategory = g.specifications?.type || g.specifications?.category || '';
        if (!selectedCategories.some(cat => gadgetCategory.includes(cat))) return false;
      }
      if (selectedPriceRange && (g.price < selectedPriceRange.min || g.price > selectedPriceRange.max)) return false;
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
          <Zap className="w-24 h-24 text-gray-400 mx-auto mb-6 animate-pulse" />
          <p className="text-2xl font-bold text-gray-700">Loading Gadgets...</p>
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
          <span className="text-gray-900 font-medium">Gadgets & Accessories</span>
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

                {/* Active Filters */}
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
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Gadgets & Accessories</h1>
                  <p className="text-sm text-gray-600 mt-2">
                    Showing 1–{filteredGadgets.length} of {products.length} products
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

            {/* Product Cards - Your Original Style */}
            <div className="space-y-6">
              {filteredGadgets.map((g) => (
                <div key={g._id} id={g._id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100">
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Image Section */}
                      <div className="relative w-full sm:w-56 md:w-64 flex-shrink-0">
                        <div className="aspect-square relative bg-gray-50 rounded-lg overflow-hidden">
                          {g.badge && (
                            <div className={`absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
                              g.badge === "Bestseller" ? "bg-orange-500" :
                              g.badge === "Top Rated" ? "bg-green-600" :
                              g.badge === "Hot Deal" ? "bg-red-600" : "bg-blue-600"
                            }`}>
                              {g.badge}
                            </div>
                          )}
                          <button
                            onClick={() => toggleArray(favorites, setFavorites, g._id)}
                            className="absolute top-3 right-3 z-20 bg-white p-2.5 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all"
                          >
                            <Heart className={`w-5 h-5 transition-colors ${favorites.includes(g._id) ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
                          </button>
                          <img 
                            src={g.images?.[0] || "https://via.placeholder.com/400x400?text=No+Image"} 
                            alt={g.name} 
                            className="w-full h-full object-contain p-6" 
                          />
                        </div>
                        <div className="mt-4 flex items-center justify-center gap-2">
                          <input 
                            type="checkbox" 
                            checked={compareList.includes(g._id)} 
                            onChange={() => toggleArray(compareList, setCompareList, g._id)} 
                            className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" 
                          />
                          <span className="text-sm text-gray-600 font-medium">Add to Compare</span>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 flex-1">
                          {/* Title, Rating, Specs */}
                          <div className="flex-1">
                            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer line-clamp-2 transition-colors">
                              {g.name}
                            </h2>
                            <div className="flex items-center gap-4 mb-5">
                              <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow-sm">
                                {g.rating || 4.6} <Star className="w-4 h-4 fill-white ml-1.5" />
                              </div>
                              <span className="text-sm text-gray-600 font-medium">
                                1,234 Ratings • 567 Reviews
                              </span>
                            </div>
                            <ul className="space-y-2.5 text-sm text-gray-700">
                              {g.specifications ? (
                                <>
                                  {g.specifications.type && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{g.specifications.type}</span></li>}
                                  {g.specifications.battery && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{g.specifications.battery}</span></li>}
                                  {g.specifications.connectivity && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{g.specifications.connectivity}</span></li>}
                                  {g.specifications.waterResistance && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{g.specifications.waterResistance}</span></li>}
                                  {g.specifications.feature && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{g.specifications.feature}</span></li>}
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
                                  ₹{g.price?.toLocaleString()}
                                </div>
                                <div className="flex items-center">
                                  <Shield className="w-5 h-5 text-blue-600" />
                                  <span className="text-sm text-gray-600 ml-1 font-medium">Assured</span>
                                </div>
                              </div>
                              {g.originalPrice && (
                                <div className="flex items-center gap-3">
                                  <span className="text-base text-gray-500 line-through">
                                    ₹{g.originalPrice.toLocaleString()}
                                  </span>
                                  <span className="text-lg font-bold text-green-600">
                                    {Math.round(((g.originalPrice - g.price) / g.originalPrice) * 100)}% off
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="space-y-3 mb-6">
                              {g.exchangeOffer > 0 && (
                                <p className="text-sm text-green-700 font-medium">
                                  Upto ₹{g.exchangeOffer.toLocaleString()} Off on Exchange
                                </p>
                              )}
                              <div className="inline-flex items-center bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
                                {g.bankOffer || "Bank Offers Available"}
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
            {filteredGadgets.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 sm:p-20 text-center">
                <Zap className="w-32 h-32 text-gray-300 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-gray-900 mb-3">No gadgets found</h3>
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