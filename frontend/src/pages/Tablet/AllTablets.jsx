// import React, { useState, useRef, useEffect } from "react";
// import {
//   Star,
//   Heart,
//   ShoppingCart,
//   ChevronRight,
//   X,
//   Shield,
//   Search,
//   Tablet,
//   Menu,
//   ChevronDown,
// } from "lucide-react";

// // Sample Tablets Data

// const sampleTablets = [

//   {

//     id: 1,

//     name: "Apple iPad Pro 12.9-inch (M2, 128GB, Wi-Fi, Space Gray)",

//     price: 109900,

//     originalPrice: 129900,

//     exchangeOffer: 25000,

//     rating: 4.8,

//     reviews: 38450,

//     totalReviews: 2340,

//     brand: "Apple",

//     badge: "Bestseller",

//     specs: [

//       "Apple M2 Chip",

//       "8 GB RAM",

//       "128 GB Storage",

//       "12.9 inch Liquid Retina XDR Display",

//       "iPadOS, Space Gray, 682 g",

//       "1 Year Limited Warranty",

//     ],

//     bankOffer: "Bank Offer",

//     image: "https://www.bhphotovideo.com/images/fb/apple_mnxr3ll_a_12_9_ipad_pro_m2_1731117.jpg",

//   },



//   {

//     id: 2,

//     name: "Samsung Galaxy Tab S9 (12GB RAM, 256GB, Wi-Fi + 5G)",

//     price: 74999,

//     originalPrice: 89999,

//     exchangeOffer: 20000,

//     rating: 4.7,

//     reviews: 29870,

//     totalReviews: 1890,

//     brand: "Samsung",

//     badge: "Top Rated",

//     specs: [

//       "Snapdragon 8 Gen 2 Processor",

//       "12 GB RAM",

//       "256 GB Storage (Expandable)",

//       "11 inch Dynamic AMOLED 2X Display",

//       "Android 13, Graphite, 498 g",

//       "1 Year Manufacturer Warranty",

//     ],

//     bankOffer: "No Cost EMI",

//     image: "https://m.media-amazon.com/images/I/71wf0FpPBcL.jpg",

//   },



//   {

//     id: 3,

//     name: "OnePlus Pad (8GB RAM, 128GB, Wi-Fi, Halo Green)",

//     price: 37999,

//     originalPrice: 44999,

//     exchangeOffer: 12000,

//     rating: 4.5,

//     reviews: 24560,

//     totalReviews: 3120,

//     brand: "OnePlus",

//     badge: "Hot Deal",

//     specs: [

//       "MediaTek Dimensity 9000 Processor",

//       "8 GB RAM",

//       "128 GB Storage",

//       "11.61 inch 2.8K LCD Display",

//       "Android 13.1, Halo Green, 552 g",

//       "1 Year Warranty",

//     ],

//     bankOffer: "Bank Offer",

//     image: "https://thegadgetflow.com/wp-content/uploads/2023/02/OnePlus-Pad-5G-Halo-Green-Ultra-Lightweight-Tablet-01.jpg",

//   },



//   {

//     id: 4,

//     name: "Lenovo Tab P11 Pro Gen 2 (6GB RAM, 128GB, Wi-Fi)",

//     price: 42990,

//     originalPrice: 52990,

//     exchangeOffer: 10000,

//     rating: 4.4,

//     reviews: 16780,

//     totalReviews: 1560,

//     brand: "Lenovo",

//     badge: "Value Buy",

//     specs: [

//       "MediaTek Kompanio 1300T Processor",

//       "6 GB RAM",

//       "128 GB Storage (Expandable)",

//       "11.2 inch OLED Display",

//       "Android 12, Storm Grey, 480 g",

//       "1 Year Warranty",

//     ],

//     bankOffer: "Bank Offer",

//     image: "https://www.notebookcheck.net/uploads/tx_nbc2/Lenovo_Tab_P11_Pro_Gen2.jpg",

//   },



//   {

//     id: 5,

//     name: "Apple iPad Air (M1, 64GB, Wi-Fi, Starlight)",

//     price: 59900,

//     originalPrice: 69900,

//     exchangeOffer: 18000,

//     rating: 4.8,

//     reviews: 42340,

//     totalReviews: 3890,

//     brand: "Apple",

//     badge: "Bestseller",

//     specs: [

//       "Apple M1 Chip",

//       "8 GB RAM",

//       "64 GB Storage",

//       "10.9 inch Liquid Retina Display",

//       "iPadOS, Starlight, 461 g",

//       "1 Year Limited Warranty",

//     ],

//     bankOffer: "No Cost EMI",

//     image: "https://www.bhphotovideo.com/images/fb/apple_mm6v3ll_a_ipad_air_m1_64gb_wifi_lte_1694874.jpg",

//   },

//   {

//     id: 6,

//     name: "Xiaomi Pad 6 (6GB RAM, 128GB, Wi-Fi, Mist Blue)",

//     price: 26999,

//     originalPrice: 32999,

//     exchangeOffer: 8000,

//     rating: 4.3,

//     reviews: 19870,

//     totalReviews: 2340,

//     brand: "Xiaomi",

//     specs: [

//       "Snapdragon 870 Processor",

//       "6 GB RAM",

//       "128 GB Storage",

//       "11 inch LCD Display 144Hz",

//       "MIUI Pad 14, Mist Blue, 490 g",

//       "1 Year Warranty",

//     ],

//     bankOffer: "Bank Offer",

//     image: "https://i02.appmifile.com/557_operatorx_operatorx_uploadTiptapImage/06/07/2023/3ec4ac5dd8b376c1a85a16b0dcbc426e.png",

//   },



//   {

//     id: 7,

//     name: "Samsung Galaxy Tab A9+ (8GB RAM, 128GB, LTE)",

//     price: 24999,

//     originalPrice: 29999,

//     exchangeOffer: 7000,

//     rating: 4.4,

//     reviews: 21340,

//     totalReviews: 2120,

//     brand: "Samsung",

//     specs: [

//       "Snapdragon 695 Processor",

//       "8 GB RAM",

//       "128 GB Storage (Expandable)",

//       "11 inch TFT Display",

//       "Android 13, Graphite, 480 g",

//       "1 Year Warranty",

//     ],

//     bankOffer: "Bank Offer",

//     image: "https://m.media-amazon.com/images/I/61d46oYQgdL._AC_UF894,1000_QL80_.jpg",

//   },



//   {

//     id: 8,

//     name: "Realme Pad 2 (8GB RAM, 256GB, Wi-Fi + LTE)",

//     price: 22999,

//     originalPrice: 27999,

//     exchangeOffer: 6000,

//     rating: 4.3,

//     reviews: 15670,

//     totalReviews: 1890,

//     brand: "Realme",

//     specs: [

//       "MediaTek Helio G99 Processor",

//       "8 GB RAM",

//       "256 GB Storage (Expandable)",

//       "11.5 inch 2K Display",

//       "Android 13, Imagination Grey, 518 g",

//       "1 Year Warranty",

//     ],

//     bankOffer: "No Cost EMI",

//     image: "https://images.gizbot.com/webp/img/2023/07/realme-pad-2-featured-1690280904.jpg",

//   },



// ];

// // Filter Options
// const brands = [
//   "Apple", "Samsung", "Lenovo", "OnePlus", "Xiaomi", "Realme",
//   "Honor", "Google", "Amazon", "Huawei", "Microsoft", "ASUS", "Nokia"
// ];

// const processors = [
//   "Apple M2", "Apple M1", "Snapdragon 8 Gen 2", "Snapdragon 870",
//   "Snapdragon 695", "MediaTek Dimensity 9000", "MediaTek Helio G99",
//   "MediaTek Kompanio 1300T"
// ];

// const ramOptions = ["6 GB", "8 GB", "12 GB"];

// const screenSizeOptions = [
//   "7-8 inch",
//   "8.1-10 inch",
//   "10.1-11 inch",
//   "11.1-12 inch",
//   "12.1 inch & above"
// ];

// const sortOptions = [
//   { value: "popularity", label: "Popularity" },
//   { value: "lowToHigh", label: "Price -- Low to High" },
//   { value: "highToLow", label: "Price -- High to Low" },
//   { value: "newest", label: "Newest First" },
// ];

// export default function AllTablets() {
//   const [sortBy, setSortBy] = useState("popularity");
//   const [isSortOpen, setIsSortOpen] = useState(false);
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [selectedProcessors, setSelectedProcessors] = useState([]);
//   const [selectedRAM, setSelectedRAM] = useState([]);
//   const [selectedScreenSizes, setSelectedScreenSizes] = useState([]);
//   const [favorites, setFavorites] = useState([]);
//   const [compareList, setCompareList] = useState([]);
//   const [showMoreBrands, setShowMoreBrands] = useState(false);
//   const [showMoreProcessors, setShowMoreProcessors] = useState(false);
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

//   const currentSortLabel = sortOptions.find(opt => opt.value === sortBy)?.label || "Popularity";

//   const toggleArray = (prev, setPrev, value) => {
//     setPrev(p => p.includes(value) ? p.filter(i => i !== value) : [...p, value]);
//   };

//   const clearAllFilters = () => {
//     setSelectedBrands([]);
//     setSelectedProcessors([]);
//     setSelectedRAM([]);
//     setSelectedScreenSizes([]);
//   };

//   // Extract screen size category from name
//   const getScreenSizeCategory = (tablet) => {
//     const match = tablet.name.match(/(\d+(?:\.\d+)?)\s*inch/i);
//     if (!match) return "11.1-12 inch";
//     const size = parseFloat(match[1]);
//     if (size <= 8) return "7-8 inch";
//     if (size <= 10) return "8.1-10 inch";
//     if (size <= 11) return "10.1-11 inch";
//     if (size <= 12) return "11.1-12 inch";
//     return "12.1 inch & above";
//   };

//   // Filtering & Sorting - Correct variable name
//   const sortedAndFilteredTablets = sampleTablets
//     .filter((tablet) => {
//       const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(tablet.brand);
//       const processorMatch = selectedProcessors.length === 0 ||
//         tablet.specs.some(spec => selectedProcessors.some(p => spec.includes(p)));
//       const ramMatch = selectedRAM.length === 0 ||
//         tablet.specs.some(spec => selectedRAM.some(r => spec.includes(r)));
//       const screenMatch = selectedScreenSizes.length === 0 ||
//         selectedScreenSizes.includes(getScreenSizeCategory(tablet));
//       return brandMatch && processorMatch && ramMatch && screenMatch;
//     })
//     .sort((a, b) => {
//       if (sortBy === "lowToHigh") return a.price - b.price;
//       if (sortBy === "highToLow") return b.price - a.price;
//       if (sortBy === "newest") return b.id - a.id;
//       return 0;
//     });

//   const visibleBrands = showMoreBrands ? brands : brands.slice(0, 8);
//   const visibleProcessors = showMoreProcessors ? processors : processors.slice(0, 8);

//   const hasActiveFilters = selectedBrands.length > 0 || selectedProcessors.length > 0 ||
//     selectedRAM.length > 0 || selectedScreenSizes.length > 0;
//   const activeFilterCount = selectedBrands.length + selectedProcessors.length +
//     selectedRAM.length + selectedScreenSizes.length;

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
//         {/* Breadcrumb */}
//         <div className="flex items-center gap-2 text-sm text-gray-600 mb-6 overflow-x-auto whitespace-nowrap">
//           <span className="hover:text-blue-600 cursor-pointer">Home</span>
//           <ChevronRight className="w-4 h-4 flex-shrink-0" />
//           <span className="hover:text-blue-600 cursor-pointer">Electronics</span>
//           <ChevronRight className="w-4 h-4 flex-shrink-0" />
//           <span className="text-gray-900 font-medium">Tablets</span>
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
//           {/* Filters Sidebar - unchanged */}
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

//                 {/* Active Filters Tags */}
//                 {hasActiveFilters && (
//                   <div className="mb-6 pb-4 border-b border-gray-100">
//                     <div className="flex flex-wrap gap-2">
//                       {selectedBrands.map(b => (
//                         <button key={b} onClick={() => toggleArray(selectedBrands, setSelectedBrands, b)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{b}
//                         </button>
//                       ))}
//                       {selectedProcessors.map(p => (
//                         <button key={p} onClick={() => toggleArray(selectedProcessors, setSelectedProcessors, p)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{p}
//                         </button>
//                       ))}
//                       {selectedRAM.map(r => (
//                         <button key={r} onClick={() => toggleArray(selectedRAM, setSelectedRAM, r)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{r} RAM
//                         </button>
//                       ))}
//                       {selectedScreenSizes.map(s => (
//                         <button key={s} onClick={() => toggleArray(selectedScreenSizes, setSelectedScreenSizes, s)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{s}
//                         </button>
//                       ))}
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
//                     {visibleBrands.map(brand => (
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

//                 {/* Processor */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Processor</h3>
//                   <div className="space-y-3 max-h-60 overflow-y-auto">
//                     {visibleProcessors.map(proc => (
//                       <label key={proc} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
//                         <input type="checkbox" checked={selectedProcessors.includes(proc)} onChange={() => toggleArray(selectedProcessors, setSelectedProcessors, proc)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
//                         <span className="text-sm text-gray-700">{proc}</span>
//                       </label>
//                     ))}
//                   </div>
//                   {processors.length > 8 && (
//                     <button onClick={() => setShowMoreProcessors(!showMoreProcessors)} className="text-blue-600 text-sm font-medium mt-4 hover:underline block">
//                       {showMoreProcessors ? "SHOW LESS" : `${processors.length - 8} MORE`}
//                     </button>
//                   )}
//                 </div>

//                 {/* RAM */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">RAM</h3>
//                   <div className="space-y-3">
//                     {ramOptions.map(ram => (
//                       <label key={ram} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
//                         <input type="checkbox" checked={selectedRAM.includes(ram)} onChange={() => toggleArray(selectedRAM, setSelectedRAM, ram)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
//                         <span className="text-sm text-gray-700">{ram}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Screen Size */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Screen Size</h3>
//                   <div className="space-y-3">
//                     {screenSizeOptions.map(size => (
//                       <label key={size} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
//                         <input type="checkbox" checked={selectedScreenSizes.includes(size)} onChange={() => toggleArray(selectedScreenSizes, setSelectedScreenSizes, size)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
//                         <span className="text-sm text-gray-700">{size}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Products Section */}
//           <div className="flex-1">
//             {/* Header with Sort Dropdown */}
//             <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
//                 <div className="text-center lg:text-left">
//                   <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Tablets</h1>
//                   <p className="text-sm text-gray-600 mt-2">
//                     Showing 1–{sortedAndFilteredTablets.length} of {sampleTablets.length} products
//                   </p>
//                 </div>

//                 {/* Sort By Dropdown */}
//                 <div ref={dropdownRef} className="relative w-full lg:w-auto">
//                   <span className="block text-sm font-medium text-gray-700 mb-2 text-center lg:text-right">
//                     Sort By
//                   </span>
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
//                         {sortOptions.map(opt => (
//                           <button
//                             key={opt.value}
//                             onClick={() => {
//                               setSortBy(opt.value);
//                               setIsSortOpen(false);
//                             }}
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

//             {/* Product Cards */}
//          {/* Product Cards - Flipkart Style (Final & Clean) */}
//             <div className="space-y-6">
//               {sortedAndFilteredTablets.map(tablet => (
//                 <div key={tablet.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100">
//                   <div className="p-4 sm:p-6">
//                     <div className="flex flex-col sm:flex-row gap-6">
//                       {/* Image Section */}
//                       <div className="relative w-full sm:w-56 md:w-64 flex-shrink-0">
//                         <div className="aspect-square relative bg-gray-50 rounded-lg overflow-hidden">
//                           {tablet.badge && (
//                             <div className={`absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
//                               tablet.badge === "Bestseller" ? "bg-orange-500" :
//                               tablet.badge === "Top Rated" ? "bg-green-600" :
//                               tablet.badge === "Hot Deal" ? "bg-red-600" : "bg-blue-600"
//                             }`}>
//                               {tablet.badge}
//                             </div>
//                           )}
//                           <button
//                             onClick={() => toggleArray(favorites, setFavorites, tablet.id)}
//                             className="absolute top-3 right-3 z-20 bg-white p-2.5 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all"
//                           >
//                             <Heart className={`w-5 h-5 transition-colors ${favorites.includes(tablet.id) ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
//                           </button>
//                           <img 
//                             src={tablet.image} 
//                             alt={tablet.name} 
//                             className="w-full h-full object-contain p-6" 
//                           />
//                         </div>
//                         <div className="mt-4 flex items-center justify-center gap-2">
//                           <input 
//                             type="checkbox" 
//                             checked={compareList.includes(tablet.id)} 
//                             onChange={() => toggleArray(compareList, setCompareList, tablet.id)} 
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
//                               {tablet.name}
//                             </h2>
//                             <div className="flex items-center gap-4 mb-5">
//                               <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow-sm">
//                                 {tablet.rating} <Star className="w-4 h-4 fill-white ml-1.5" />
//                               </div>
//                               <span className="text-sm text-gray-600 font-medium">
//                                 {tablet.reviews.toLocaleString()} Ratings • {tablet.totalReviews.toLocaleString()} Reviews
//                               </span>
//                             </div>
//                             <ul className="space-y-2.5 text-sm text-gray-700">
//                               {tablet.specs.map((spec, idx) => (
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
//                                   ₹{tablet.price.toLocaleString()}
//                                 </div>
//                                 <div className="flex items-center">
//                                   <Shield className="w-5 h-5 text-blue-600" />
//                                   <span className="text-sm text-gray-600 ml-1 font-medium">Assured</span>
//                                 </div>
//                               </div>
//                               <div className="flex items-center gap-3">
//                                 <span className="text-base text-gray-500 line-through">
//                                   ₹{tablet.originalPrice.toLocaleString()}
//                                 </span>
//                                 <span className="text-lg font-bold text-green-600">
//                                   {Math.round(((tablet.originalPrice - tablet.price) / tablet.originalPrice) * 100)}% off
//                                 </span>
//                               </div>
//                             </div>

//                             <div className="space-y-3 mb-6">
//                               <p className="text-sm text-green-700 font-medium">
//                                 Upto ₹{tablet.exchangeOffer.toLocaleString()} Off on Exchange
//                               </p>
//                               <div className="inline-flex items-center bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
//                                 {tablet.bankOffer}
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
//             {sortedAndFilteredTablets.length === 0 && (
//               <div className="bg-white rounded-xl shadow-sm p-12 sm:p-20 text-center">
//                 <Tablet className="w-32 h-32 text-gray-300 mx-auto mb-6" />
//                 <h3 className="text-3xl font-bold text-gray-900 mb-3">No tablets found</h3>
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
// src/pages/tablets/AllTablets.jsx
import React, { useState, useRef, useEffect } from "react";
import {
  Star,
  Heart,
  ShoppingCart,
  ChevronRight,
  X,
  Shield,
  Search,
  Tablet,
  Menu,
  ChevronDown,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { getProducts } from '../../services/api'; // Backend connection

// Filter Options - same as your original
const brands = [
  "Apple", "Samsung", "Lenovo", "OnePlus", "Xiaomi", "Realme",
  "Honor", "Google", "Amazon", "Huawei", "Microsoft", "ASUS", "Nokia"
];

const processors = [
  "Apple M2", "Apple M1", "Snapdragon 8 Gen 2", "Snapdragon 870",
  "Snapdragon 695", "MediaTek Dimensity 9000", "MediaTek Helio G99",
  "MediaTek Kompanio 1300T"
];

const ramOptions = ["6 GB", "8 GB", "12 GB"];

const screenSizeOptions = [
  "7-8 inch",
  "8.1-10 inch",
  "10.1-11 inch",
  "11.1-12 inch",
  "12.1 inch & above"
];

const sortOptions = [
  { value: "popularity", label: "Popularity" },
  { value: "lowToHigh", label: "Price -- Low to High" },
  { value: "highToLow", label: "Price -- High to Low" },
  { value: "newest", label: "Newest First" },
];

export default function AllTablets() {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sortBy, setSortBy] = useState("popularity");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedProcessors, setSelectedProcessors] = useState([]);
  const [selectedRAM, setSelectedRAM] = useState([]);
  const [selectedScreenSizes, setSelectedScreenSizes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [showMoreBrands, setShowMoreBrands] = useState(false);
  const [showMoreProcessors, setShowMoreProcessors] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Load live tablets from backend
  useEffect(() => {
    const fetchTablets = async () => {
      setLoading(true);
      try {
        const data = await getProducts('Tablets');
        setProducts(data);
      } catch (err) {
        console.error('Failed to load tablets:', err);
        setProducts([]);
      }
      setLoading(false);
    };
    fetchTablets();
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

  const currentSortLabel = sortOptions.find(opt => opt.value === sortBy)?.label || "Popularity";

  const toggleArray = (prev, setPrev, value) => {
    setPrev(p => p.includes(value) ? p.filter(i => i !== value) : [...p, value]);
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedProcessors([]);
    setSelectedRAM([]);
    setSelectedScreenSizes([]);
  };

  // Extract screen size from name or specifications
  const getScreenSizeCategory = (tablet) => {
    const specDisplay = tablet.specifications?.display || '';
    const match = specDisplay.match(/(\d+(?:\.\d+)?)\s*inch/i);
    if (match) {
      const size = parseFloat(match[1]);
      if (size <= 8) return "7-8 inch";
      if (size <= 10) return "8.1-10 inch";
      if (size <= 11) return "10.1-11 inch";
      if (size <= 12) return "11.1-12 inch";
      return "12.1 inch & above";
    }
    return "11.1-12 inch"; // fallback
  };

  const filteredTablets = products
    .filter((tablet) => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(tablet.brand)) return false;
      if (selectedProcessors.length > 0 && !selectedProcessors.some(p => tablet.specifications?.processor?.includes(p))) return false;
      if (selectedRAM.length > 0 && !selectedRAM.includes(tablet.specifications?.ram)) return false;
      if (selectedScreenSizes.length > 0 && !selectedScreenSizes.includes(getScreenSizeCategory(tablet))) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "lowToHigh") return a.price - b.price;
      if (sortBy === "highToLow") return b.price - a.price;
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  const hasActiveFilters = selectedBrands.length > 0 || selectedProcessors.length > 0 ||
    selectedRAM.length > 0 || selectedScreenSizes.length > 0;
  const activeFilterCount = selectedBrands.length + selectedProcessors.length +
    selectedRAM.length + selectedScreenSizes.length;

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Tablet className="w-24 h-24 text-gray-400 mx-auto mb-6 animate-pulse" />
          <p className="text-2xl font-bold text-gray-700">Loading Tablets...</p>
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
          <span className="text-gray-900 font-medium">Tablets</span>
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

                {/* Active Filters Tags */}
                {hasActiveFilters && (
                  <div className="mb-6 pb-4 border-b border-gray-100">
                    <div className="flex flex-wrap gap-2">
                      {selectedBrands.map(b => (
                        <button key={b} onClick={() => toggleArray(selectedBrands, setSelectedBrands, b)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{b}
                        </button>
                      ))}
                      {selectedProcessors.map(p => (
                        <button key={p} onClick={() => toggleArray(selectedProcessors, setSelectedProcessors, p)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{p}
                        </button>
                      ))}
                      {selectedRAM.map(r => (
                        <button key={r} onClick={() => toggleArray(selectedRAM, setSelectedRAM, r)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{r} RAM
                        </button>
                      ))}
                      {selectedScreenSizes.map(s => (
                        <button key={s} onClick={() => toggleArray(selectedScreenSizes, setSelectedScreenSizes, s)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{s}
                        </button>
                      ))}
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
                    {(showMoreBrands ? brands : brands.slice(0, 8)).map(brand => (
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

                {/* Processor */}
                <div className="mb-8">
                  <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Processor</h3>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {(showMoreProcessors ? processors : processors.slice(0, 8)).map(proc => (
                      <label key={proc} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="checkbox" checked={selectedProcessors.includes(proc)} onChange={() => toggleArray(selectedProcessors, setSelectedProcessors, proc)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                        <span className="text-sm text-gray-700">{proc}</span>
                      </label>
                    ))}
                  </div>
                  {processors.length > 8 && (
                    <button onClick={() => setShowMoreProcessors(!showMoreProcessors)} className="text-blue-600 text-sm font-medium mt-4 hover:underline block">
                      {showMoreProcessors ? "SHOW LESS" : `${processors.length - 8} MORE`}
                    </button>
                  )}
                </div>

                {/* RAM */}
                <div className="mb-8">
                  <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">RAM</h3>
                  <div className="space-y-3">
                    {ramOptions.map(ram => (
                      <label key={ram} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="checkbox" checked={selectedRAM.includes(ram)} onChange={() => toggleArray(selectedRAM, setSelectedRAM, ram)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                        <span className="text-sm text-gray-700">{ram}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Screen Size */}
                <div className="mb-8">
                  <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Screen Size</h3>
                  <div className="space-y-3">
                    {screenSizeOptions.map(size => (
                      <label key={size} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="checkbox" checked={selectedScreenSizes.includes(size)} onChange={() => toggleArray(selectedScreenSizes, setSelectedScreenSizes, size)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                        <span className="text-sm text-gray-700">{size}</span>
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
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Tablets</h1>
                  <p className="text-sm text-gray-600 mt-2">
                    Showing 1–{filteredTablets.length} of {products.length} products
                  </p>
                </div>

                <div ref={dropdownRef} className="relative w-full lg:w-auto">
                  <span className="block text-sm font-medium text-gray-700 mb-2 text-center lg:text-right">
                    Sort By
                  </span>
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
                        {sortOptions.map(opt => (
                          <button
                            key={opt.value}
                            onClick={() => {
                              setSortBy(opt.value);
                              setIsSortOpen(false);
                            }}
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
              {filteredTablets.map(tablet => (
                <div key={tablet._id} id={tablet._id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100">
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Image Section */}
                      <div className="relative w-full sm:w-56 md:w-64 flex-shrink-0">
                        <div className="aspect-square relative bg-gray-50 rounded-lg overflow-hidden">
                          {tablet.badge && (
                            <div className={`absolute top-3 left-3 z-20 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
                              tablet.badge === "Bestseller" ? "bg-orange-500" :
                              tablet.badge === "Top Rated" ? "bg-green-600" :
                              tablet.badge === "Hot Deal" ? "bg-red-600" : "bg-blue-600"
                            }`}>
                              {tablet.badge}
                            </div>
                          )}
                          <button
                            onClick={() => toggleArray(favorites, setFavorites, tablet._id)}
                            className="absolute top-3 right-3 z-20 bg-white p-2.5 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all"
                          >
                            <Heart className={`w-5 h-5 transition-colors ${favorites.includes(tablet._id) ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
                          </button>
                          <img 
                            src={tablet.images?.[0] || "https://via.placeholder.com/400x400?text=No+Image"} 
                            alt={tablet.name} 
                            className="w-full h-full object-contain p-6" 
                          />
                        </div>
                        <div className="mt-4 flex items-center justify-center gap-2">
                          <input 
                            type="checkbox" 
                            checked={compareList.includes(tablet._id)} 
                            onChange={() => toggleArray(compareList, setCompareList, tablet._id)} 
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
                              {tablet.name}
                            </h2>
                            <div className="flex items-center gap-4 mb-5">
                              <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow-sm">
                                {tablet.rating || 4.5} <Star className="w-4 h-4 fill-white ml-1.5" />
                              </div>
                              <span className="text-sm text-gray-600 font-medium">
                                1,234 Ratings • 567 Reviews
                              </span>
                            </div>
                            <ul className="space-y-2.5 text-sm text-gray-700">
                              {tablet.specifications ? (
                                <>
                                  {tablet.specifications.processor && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{tablet.specifications.processor}</span></li>}
                                  {tablet.specifications.ram && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{tablet.specifications.ram} RAM</span></li>}
                                  {tablet.specifications.storage && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{tablet.specifications.storage} Storage</span></li>}
                                  {tablet.specifications.display && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{tablet.specifications.display}</span></li>}
                                  {tablet.specifications.battery && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{tablet.specifications.battery}</span></li>}
                                  {tablet.specifications.weight && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{tablet.specifications.weight}</span></li>}
                                  {tablet.specifications.connectivity && <li className="flex items-start gap-3"><span className="text-gray-500 mt-0.5">•</span><span>{tablet.specifications.connectivity}</span></li>}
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
                                  ₹{tablet.price?.toLocaleString()}
                                </div>
                                <div className="flex items-center">
                                  <Shield className="w-5 h-5 text-blue-600" />
                                  <span className="text-sm text-gray-600 ml-1 font-medium">Assured</span>
                                </div>
                              </div>
                              {tablet.originalPrice && (
                                <div className="flex items-center gap-3">
                                  <span className="text-base text-gray-500 line-through">
                                    ₹{tablet.originalPrice.toLocaleString()}
                                  </span>
                                  <span className="text-lg font-bold text-green-600">
                                    {Math.round(((tablet.originalPrice - tablet.price) / tablet.originalPrice) * 100)}% off
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="space-y-3 mb-6">
                              {tablet.exchangeOffer > 0 && (
                                <p className="text-sm text-green-700 font-medium">
                                  Upto ₹{tablet.exchangeOffer.toLocaleString()} Off on Exchange
                                </p>
                              )}
                              <div className="inline-flex items-center bg-green-50 text-green-700 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
                                {tablet.bankOffer || "Bank Offers Available"}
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
            {filteredTablets.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 sm:p-20 text-center">
                <Tablet className="w-32 h-32 text-gray-300 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-gray-900 mb-3">No tablets found</h3>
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