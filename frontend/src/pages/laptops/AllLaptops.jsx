// import React, { useState, useRef, useEffect } from "react";
// import {
//   Star,
//   Heart,
//   ShoppingCart,
//   ChevronRight,
//   X,
//   Shield,
//   Search,
//   Laptop,
//   Menu,
//   ChevronDown,
// } from "lucide-react";

// // Sample Laptops Data

// const sampleLaptops = [

//   {

//     id: 1,

//     name: "Apple MacBook Air M3 (13-inch, 8GB RAM, 256GB SSD, Space Gray)",

//     price: 114990,

//     originalPrice: 134900,

//     exchangeOffer: 30000,

//     rating: 4.8,

//     reviews: 45670,

//     totalReviews: 8340,

//     brand: "Apple",

//     badge: "Bestseller",

//     specs: [

//       "Apple M3 Chip",

//       "8 GB Unified RAM",

//       "256 GB SSD Storage",

//       "13.6 inch Liquid Retina Display",

//       "macOS, Space Gray, 1.24 kg",

//       "1 Year Limited Warranty"

//     ],

//     bankOffer: "Bank Offer",

//     processor: "Apple M3",

//     ram: "8 GB",

//     storage: "256 GB",

//     screenSize: "13-14 inch",

//     image: "https://www.bhphotovideo.com/images/fb/apple_mrxp3ll_a_13_6_macbook_air_m3_1814972.jpg",

//   },



//   {

//     id: 2,

//     name: "Dell XPS 13 (Intel Core i7 13th Gen, 16GB RAM, 512GB SSD)",

//     price: 139999,

//     originalPrice: 159999,

//     exchangeOffer: 25000,

//     rating: 4.7,

//     reviews: 32450,

//     totalReviews: 5120,

//     badge: "Top Rated",

//     specs: [

//       "Intel Core i7 13th Gen Processor",

//       "16 GB DDR5 RAM",

//       "512 GB SSD Storage",

//       "13.4 inch FHD+ InfinityEdge Display",

//       "Windows 11 Home, Platinum Silver, 1.19 kg",

//       "1 Year Onsite Hardware Service"

//     ],

//     bankOffer: "No Cost EMI",

//     processor: "Intel Core i7",

//     ram: "16 GB",

//     storage: "512 GB",

//     screenSize: "13-14 inch",

//     image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/9345/media-gallery/touch/silver/xps-13-9345-laptop-silver-copilot-pc-mg.png?fmt=pjpg&pscan=auto&scl=1&wid=2041&hei=1340&qlt=100,1&resMode=sharp2&size=2041,1340&chrss=full&imwidth=5000",

//   },



//   // {

//   //   id: 3,

//   //   name: "HP Pavilion Gaming (AMD Ryzen 7, 16GB RAM, 512GB SSD, RTX 4050)",

//   //   price: 89990,

//   //   originalPrice: 109990,

//   //   exchangeOffer: 20000,

//   //   rating: 4.5,

//   //   reviews: 28900,

//   //   totalReviews: 3890,

//   //   badge: "Hot Deal",

//   //   specs: [

//   //     "AMD Ryzen 7 7840HS Processor",

//   //     "16 GB DDR5 RAM",

//   //     "512 GB SSD Storage",

//   //     "15.6 inch FHD 144Hz Display",

//   //     "NVIDIA RTX 4050 6GB Graphics",

//   //     "Windows 11 Home, Shadow Black, 2.29 kg"

//   //   ],

//   //   bankOffer: "Bank Offer",

//   //   processor: "AMD Ryzen 7",

//   //   ram: "16 GB",

//   //   storage: "512 GB",

//   //   screenSize: "15-16 inch",

//   //   image: "https://in-media.apjonlinecdn.com/catalog/product/cache/74c1057f7991b4edb2bc7bdaa76de311/8/Z/8Z3R7PA-1_T1668486141.png",

//   // },



//   {

//     id: 4,

//     name: "Lenovo IdeaPad Slim 5 (Intel Core i5 13th Gen, 16GB RAM, 512GB SSD)",

//     price: 64990,

//     originalPrice: 79990,

//     exchangeOffer: 18000,

//     rating: 4.4,

//     reviews: 19870,

//     totalReviews: 2670,

//     badge: "Value Buy",

//     specs: [

//       "Intel Core i5 13th Gen Processor",

//       "16 GB DDR4 RAM",

//       "512 GB SSD Storage",

//       "14 inch FHD IPS Display",

//       "Intel Iris Xe Graphics",

//       "Windows 11 Home, Cloud Grey, 1.46 kg"

//     ],

//     bankOffer: "Bank Offer",

//     processor: "Intel Core i5",

//     ram: "16 GB",

//     storage: "512 GB",

//     screenSize: "13-14 inch",

//     image: "https://p4-ofp.static.pub//fes/cms/2023/07/18/azuke8nl1ql6pb2ggfxu84z16nasr0597118.png",

//   },



//   {

//     id: 5,

//     name: "ASUS TUF Gaming A15 (AMD Ryzen 9, 32GB RAM, 1TB SSD, RTX 4060)",

//     price: 134990,

//     originalPrice: 159990,

//     exchangeOffer: 28000,

//     rating: 4.6,

//     reviews: 34560,

//     totalReviews: 4780,

//     badge: "Bestseller",

//     specs: [

//       "AMD Ryzen 9 7940HS Processor",

//       "32 GB DDR5 RAM",

//       "1 TB SSD Storage",

//       "15.6 inch QHD 165Hz Display",

//       "NVIDIA RTX 4060 8GB Graphics",

//       "Windows 11 Home, Mecha Gray, 2.20 kg"

//     ],

//     bankOffer: "No Cost EMI",

//     processor: "AMD Ryzen 9",

//     ram: "32 GB",

//     storage: "1 TB",

//     screenSize: "15-16 inch",

//     image: "https://m.media-amazon.com/images/I/517Xsrabi4L._AC_UF894,1000_QL80_.jpg",

//   },



//   {

//     id: 6,

//     name: "Acer Swift 3 (Intel Core i5 13th Gen, 8GB RAM, 512GB SSD)",

//     price: 54990,

//     originalPrice: 69990,

//     exchangeOffer: 15000,

//     rating: 4.3,

//     reviews: 16780,

//     totalReviews: 1890,

//     specs: [

//       "Intel Core i5 13th Gen Processor",

//       "8 GB LPDDR5 RAM",

//       "512 GB SSD Storage",

//       "14 inch FHD IPS Display",

//       "Intel Iris Xe Graphics",

//       "Windows 11 Home, Silver, 1.25 kg"

//     ],

//     bankOffer: "Bank Offer",

//     processor: "Intel Core i5",

//     ram: "8 GB",

//     storage: "512 GB",

//     screenSize: "13-14 inch",

//     image: "https://i.rtings.com/assets/products/4cveTVA4/acer-swift-3-14-2022/design-medium.jpg?format=auto",

//   },



//   {

//     id: 7,

//     name: "MSI Katana 15 (Intel Core i7 13th Gen, 16GB RAM, 1TB SSD, RTX 4070)",

//     price: 149990,

//     originalPrice: 174990,

//     exchangeOffer: 32000,

//     rating: 4.7,

//     reviews: 21340,

//     totalReviews: 2980,

//     badge: "Top Rated",

//     specs: [

//       "Intel Core i7 13th Gen Processor",

//       "16 GB DDR5 RAM",

//       "1 TB SSD Storage",

//       "15.6 inch FHD 144Hz Display",

//       "NVIDIA RTX 4070 8GB Graphics",

//       "Windows 11 Home, Black, 2.25 kg"

//     ],

//     bankOffer: "No Cost EMI",

//     processor: "Intel Core i7",

//     ram: "16 GB",

//     storage: "1 TB",

//     screenSize: "15-16 inch",

//     image: "https://asset.msi.com/resize/image/global/product/product_16924039845a4650eae389921acb63fc0f7e166f1f.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png",

//   },



//   {

//     id: 8,

//     name: "Microsoft Surface Laptop 5 (Intel Core i5 12th Gen, 8GB RAM, 256GB SSD)",

//     price: 94990,

//     originalPrice: 119990,

//     exchangeOffer: 22000,

//     rating: 4.6,

//     reviews: 12450,

//     totalReviews: 1560,

//     specs: [

//       "Intel Core i5 12th Gen Processor",

//       "8 GB LPDDR5x RAM",

//       "256 GB SSD Storage",

//       "13.5 inch PixelSense Touchscreen",

//       "Intel Iris Xe Graphics",

//       "Windows 11 Home, Platinum, 1.29 kg"

//     ],

//     bankOffer: "Bank Offer",

//     processor: "Intel Core i5",

//     ram: "8 GB",

//     storage: "256 GB",

//     screenSize: "13-14 inch",

//     image: "https://cdn.uvation.com/uvationmarketplace/catalog/product/m/i/microsoft_surface_laptop_5_platinum_6.jpg",

//   },



// ];

// // Filter Options
// const brands = ["Apple", "Dell", "HP", "Lenovo", "ASUS", "Acer", "MSI", "Microsoft"];
// const processors = ["Apple M3", "Intel Core i5", "Intel Core i7", "AMD Ryzen 7", "AMD Ryzen 9"];
// const ramOptions = ["8 GB", "16 GB", "32 GB"];
// const storageOptions = ["256 GB", "512 GB", "1 TB"];
// const screenSizes = ["13-14 inch", "15-16 inch"];

// const sortOptions = [
//   { value: "popularity", label: "Popularity" },
//   { value: "lowToHigh", label: "Price -- Low to High" },
//   { value: "highToLow", label: "Price -- High to Low" },
//   { value: "newest", label: "Newest First" },
// ];

// export default function AllLaptops() {
//   const [sortBy, setSortBy] = useState("popularity");
//   const [isSortOpen, setIsSortOpen] = useState(false);
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [selectedProcessors, setSelectedProcessors] = useState([]);
//   const [selectedRAM, setSelectedRAM] = useState([]);
//   const [selectedStorage, setSelectedStorage] = useState([]);
//   const [selectedScreenSizes, setSelectedScreenSizes] = useState([]);
//   const [favorites, setFavorites] = useState([]);
//   const [compareList, setCompareList] = useState([]);
//   const [showMoreBrands, setShowMoreBrands] = useState(false);
//   const [isFilterOpen, setIsFilterOpen] = useState(false);

//   const dropdownRef = useRef(null);

//   // Close sort dropdown on outside click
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
//     setSelectedStorage([]);
//     setSelectedScreenSizes([]);
//   };

//   const filteredLaptops = sampleLaptops
//     .filter(laptop => {
//       if (selectedBrands.length > 0 && !selectedBrands.includes(laptop.brand)) return false;
//       if (selectedProcessors.length > 0 && !selectedProcessors.some(p => laptop.processor.includes(p))) return false;
//       if (selectedRAM.length > 0 && !selectedRAM.includes(laptop.ram)) return false;
//       if (selectedStorage.length > 0 && !selectedStorage.includes(laptop.storage)) return false;
//       if (selectedScreenSizes.length > 0 && !selectedScreenSizes.includes(laptop.screenSize)) return false;
//       return true;
//     })
//     .sort((a, b) => {
//       if (sortBy === "lowToHigh") return a.price - b.price;
//       if (sortBy === "highToLow") return b.price - a.price;
//       if (sortBy === "newest") return b.id - a.id;
//       return 0;
//     });

//   const hasActiveFilters = selectedBrands.length > 0 || selectedProcessors.length > 0 ||
//     selectedRAM.length > 0 || selectedStorage.length > 0 || selectedScreenSizes.length > 0;
//   const activeFilterCount = selectedBrands.length + selectedProcessors.length +
//     selectedRAM.length + selectedStorage.length + selectedScreenSizes.length;

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
//         {/* Breadcrumb */}
//         <div className="flex items-center gap-2 text-sm text-gray-600 mb-6 overflow-x-auto whitespace-nowrap">
//           <span className="hover:text-blue-600 cursor-pointer">Home</span>
//           <ChevronRight className="w-4 h-4 flex-shrink-0" />
//           <span className="hover:text-blue-600 cursor-pointer">Computers & Laptops</span>
//           <ChevronRight className="w-4 h-4 flex-shrink-0" />
//           <span className="text-gray-900 font-medium">Laptops</span>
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
//                       {selectedStorage.map(s => (
//                         <button key={s} onClick={() => toggleArray(selectedStorage, setSelectedStorage, s)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{s} Storage
//                         </button>
//                       ))}
//                       {selectedScreenSizes.map(sz => (
//                         <button key={sz} onClick={() => toggleArray(selectedScreenSizes, setSelectedScreenSizes, sz)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
//                           <X className="w-3 h-3" />{sz}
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
//                     {(showMoreBrands ? brands : brands.slice(0, 8)).map(brand => (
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
//                   <div className="space-y-3">
//                     {processors.map(proc => (
//                       <label key={proc} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
//                         <input type="checkbox" checked={selectedProcessors.includes(proc)} onChange={() => toggleArray(selectedProcessors, setSelectedProcessors, proc)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
//                         <span className="text-sm text-gray-700">{proc}</span>
//                       </label>
//                     ))}
//                   </div>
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

//                 {/* Storage */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Storage</h3>
//                   <div className="space-y-3">
//                     {storageOptions.map(st => (
//                       <label key={st} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
//                         <input type="checkbox" checked={selectedStorage.includes(st)} onChange={() => toggleArray(selectedStorage, setSelectedStorage, st)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
//                         <span className="text-sm text-gray-700">{st}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Screen Size */}
//                 <div className="mb-8">
//                   <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Screen Size</h3>
//                   <div className="space-y-3">
//                     {screenSizes.map(size => (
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
//                   <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
//                     Laptops
//                   </h1>
//                   <p className="text-sm text-gray-600 mt-2">
//                     Showing 1–{filteredLaptops.length} of {sampleLaptops.length} products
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
//             {/* Product Cards - Flipkart Style */}
//             <div className="space-y-6">
//               {filteredLaptops.map(laptop => (
//                 <div key={laptop.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100">
//                   <div className="p-4 sm:p-6">
//                     <div className="flex flex-col sm:flex-row gap-6">
//                       {/* Image */}
//                       <div className="relative w-full sm:w-56 md:w-64 flex-shrink-0">
//                         <div className="aspect-square relative bg-gray-50 rounded-lg overflow-hidden">
//                           {laptop.badge && (
//                             <div className={`absolute top-2 left-2 z-10 px-3 py-1 rounded-full text-xs font-bold text-white ${
//                               laptop.badge === "Bestseller" ? "bg-orange-500" :
//                               laptop.badge === "Top Rated" ? "bg-green-600" :
//                               laptop.badge === "Hot Deal" ? "bg-red-600" : "bg-blue-600"
//                             }`}>
//                               {laptop.badge}
//                             </div>
//                           )}
//                           <button
//                             onClick={() => toggleArray(favorites, setFavorites, laptop.id)}
//                             className="absolute top-2 right-2 z-10 bg-white p-2 rounded-full shadow-md hover:scale-110 transition"
//                           >
//                             <Heart className={`w-5 h-5 ${favorites.includes(laptop.id) ? "text-red-500 fill-red-500" : "text-gray-400"}`} />
//                           </button>
//                           <img src={laptop.image} alt={laptop.name} className="w-full h-full object-contain" />
//                         </div>
//                         <div className="mt-4 flex items-center justify-center gap-2">
//                           <input type="checkbox" checked={compareList.includes(laptop.id)} onChange={() => toggleArray(compareList, setCompareList, laptop.id)} className="w-4 h-4 text-blue-600" />
//                           <span className="text-sm text-gray-600">Add to Compare</span>
//                         </div>
//                       </div>

//                       {/* Content */}
//                       <div className="flex-1 flex flex-col justify-between">
//                         <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 flex-1">
//                           {/* Title, Rating, Specs */}
//                           <div className="flex-1">
//                             <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer line-clamp-2">
//                               {laptop.name}
//                             </h2>
//                             <div className="flex items-center gap-3 mb-4">
//                               <div className="flex items-center bg-green-600 text-white px-2.5 py-1 rounded text-sm font-bold">
//                                 {laptop.rating} <Star className="w-3.5 h-3.5 fill-white ml-1" />
//                               </div>
//                               <span className="text-sm text-gray-600">
//                                 {laptop.reviews.toLocaleString()} Ratings • {laptop.totalReviews.toLocaleString()} Reviews
//                               </span>
//                             </div>
//                             <ul className="space-y-2 text-sm text-gray-700">
//                               {laptop.specs.map((spec, idx) => (
//                                 <li key={idx} className="flex items-start gap-2">
//                                   <span className="text-gray-400">•</span>
//                                   <span>{spec}</span>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>

//                           {/* Price & Buttons */}
//                           <div className="w-full lg:w-80 flex flex-col justify-start">
//                             <div className="mb-5">
//                               <div className="flex items-center gap-3 mb-2">
//                                 <div className="text-2xl sm:text-3xl font-bold text-gray-900">
//                                   ₹{laptop.price.toLocaleString()}
//                                 </div>
//                                 <div className="flex items-center">
//                                   <Shield className="w-5 h-5 text-blue-600" />
//                                   <span className="text-sm text-gray-600 ml-1">Assured</span>
//                                 </div>
//                               </div>
//                               <div className="flex items-center gap-3">
//                                 <span className="text-base text-gray-500 line-through">
//                                   ₹{laptop.originalPrice.toLocaleString()}
//                                 </span>
//                                 <span className="text-base sm:text-lg text-green-600 font-bold">
//                                   {Math.round(((laptop.originalPrice - laptop.price) / laptop.originalPrice) * 100)}% off
//                                 </span>
//                               </div>
//                             </div>

//                             <div className="space-y-3 mb-6">
//                               <p className="text-sm text-green-700 font-medium">
//                                 Upto ₹{laptop.exchangeOffer.toLocaleString()} Off on Exchange
//                               </p>
//                               <div className="inline-flex items-center bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
//                                 {laptop.bankOffer}
//                               </div>
//                             </div>

//                             <div className="space-y-3">
//                               <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
//                                 Buy Now
//                               </button>
//                               <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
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
//             {filteredLaptops.length === 0 && (
//               <div className="bg-white rounded-xl shadow-sm p-12 sm:p-20 text-center">
//                 <Laptop className="w-32 h-32 text-gray-300 mx-auto mb-6" />
//                 <h3 className="text-3xl font-bold text-gray-900 mb-3">No laptops found</h3>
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
// src/pages/laptops/AllLaptops.jsx

// src/pages/laptops/AllLaptops.jsx
import React, { useState, useRef, useEffect } from "react";
import {
  Star,
  Heart,
  ShoppingCart,
  ChevronRight,
  X,
  Shield,
  Search,
  Laptop,
  Menu,
  ChevronDown,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { getProducts } from '../../services/api';

// Filter Options
const brands = ["Apple", "Dell", "HP", "Lenovo", "ASUS", "Acer", "MSI", "Microsoft"];
const processors = ["Apple M3", "Intel Core i5", "Intel Core i7", "AMD Ryzen 7", "AMD Ryzen 9"];
const ramOptions = ["8 GB", "16 GB", "32 GB"];
const storageOptions = ["256 GB", "512 GB", "1 TB"];
const screenSizes = ["13-14 inch", "15-16 inch"];

const sortOptions = [
  { value: "popularity", label: "Popularity" },
  { value: "lowToHigh", label: "Price -- Low to High" },
  { value: "highToLow", label: "Price -- High to Low" },
  { value: "newest", label: "Newest First" },
];

export default function AllLaptops() {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sortBy, setSortBy] = useState("popularity");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedProcessors, setSelectedProcessors] = useState([]);
  const [selectedRAM, setSelectedRAM] = useState([]);
  const [selectedStorage, setSelectedStorage] = useState([]);
  const [selectedScreenSizes, setSelectedScreenSizes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [showMoreBrands, setShowMoreBrands] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Load live laptops from backend
  useEffect(() => {
    const fetchLaptops = async () => {
      setLoading(true);
      try {
        const data = await getProducts('Laptops');
        setProducts(data);
      } catch (err) {
        console.error('Failed to load laptops:', err);
        setProducts([]);
      }
      setLoading(false);
    };
    fetchLaptops();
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
    setSelectedStorage([]);
    setSelectedScreenSizes([]);
  };

  const filteredLaptops = products
    .filter(laptop => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(laptop.brand)) return false;
      if (selectedProcessors.length > 0 && !selectedProcessors.some(p => laptop.specifications?.processor?.includes(p))) return false;
      if (selectedRAM.length > 0 && !selectedRAM.includes(laptop.specifications?.ram)) return false;
      if (selectedStorage.length > 0 && !selectedStorage.includes(laptop.specifications?.storage)) return false;
      if (selectedScreenSizes.length > 0 && !selectedScreenSizes.includes(laptop.specifications?.display)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "lowToHigh") return a.price - b.price;
      if (sortBy === "highToLow") return b.price - a.price;
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  const hasActiveFilters = selectedBrands.length > 0 || selectedProcessors.length > 0 ||
    selectedRAM.length > 0 || selectedStorage.length > 0 || selectedScreenSizes.length > 0;
  const activeFilterCount = selectedBrands.length + selectedProcessors.length +
    selectedRAM.length + selectedStorage.length + selectedScreenSizes.length;

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Laptop className="w-24 h-24 text-gray-400 mx-auto mb-6 animate-pulse" />
          <p className="text-2xl font-bold text-gray-700">Loading Laptops...</p>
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
          <span className="hover:text-blue-600 cursor-pointer">Computers & Laptops</span>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-gray-900 font-medium">Laptops</span>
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
                      {selectedStorage.map(s => (
                        <button key={s} onClick={() => toggleArray(selectedStorage, setSelectedStorage, s)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{s} Storage
                        </button>
                      ))}
                      {selectedScreenSizes.map(sz => (
                        <button key={sz} onClick={() => toggleArray(selectedScreenSizes, setSelectedScreenSizes, sz)} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm transition">
                          <X className="w-3 h-3" />{sz}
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
                  <div className="space-y-3">
                    {processors.map(proc => (
                      <label key={proc} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="checkbox" checked={selectedProcessors.includes(proc)} onChange={() => toggleArray(selectedProcessors, setSelectedProcessors, proc)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                        <span className="text-sm text-gray-700">{proc}</span>
                      </label>
                    ))}
                  </div>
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

                {/* Storage */}
                <div className="mb-8">
                  <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Storage</h3>
                  <div className="space-y-3">
                    {storageOptions.map(st => (
                      <label key={st} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
                        <input type="checkbox" checked={selectedStorage.includes(st)} onChange={() => toggleArray(selectedStorage, setSelectedStorage, st)} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                        <span className="text-sm text-gray-700">{st}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Screen Size */}
                <div className="mb-8">
                  <h3 className="font-semibold text-sm uppercase text-gray-700 mb-4">Screen Size</h3>
                  <div className="space-y-3">
                    {screenSizes.map(size => (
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

          {/* Products Section */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="text-center lg:text-left">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    Laptops
                  </h1>
                  <p className="text-sm text-gray-600 mt-2">
                    Showing 1–{filteredLaptops.length} of {products.length} products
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
              {filteredLaptops.map(laptop => (
                <div key={laptop._id} id={laptop._id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100">
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Image */}
                      <div className="relative w-full sm:w-56 md:w-64 flex-shrink-0">
                        <div className="aspect-square relative bg-gray-50 rounded-lg overflow-hidden">
                          {laptop.badge && (
                            <div className={`absolute top-2 left-2 z-10 px-3 py-1 rounded-full text-xs font-bold text-white ${
                              laptop.badge === "Bestseller" ? "bg-orange-500" :
                              laptop.badge === "Top Rated" ? "bg-green-600" :
                              laptop.badge === "Hot Deal" ? "bg-red-600" : "bg-blue-600"
                            }`}>
                              {laptop.badge}
                            </div>
                          )}
                          <button
                            onClick={() => toggleArray(favorites, setFavorites, laptop._id)}
                            className="absolute top-2 right-2 z-10 bg-white p-2 rounded-full shadow-md hover:scale-110 transition"
                          >
                            <Heart className={`w-5 h-5 ${favorites.includes(laptop._id) ? "text-red-500 fill-red-500" : "text-gray-400"}`} />
                          </button>
                          <img 
                            src={laptop.images?.[0] || "https://via.placeholder.com/400x300?text=No+Image"} 
                            alt={laptop.name} 
                            className="w-full h-full object-contain" 
                          />
                        </div>
                        <div className="mt-4 flex items-center justify-center gap-2">
                          <input type="checkbox" checked={compareList.includes(laptop._id)} onChange={() => toggleArray(compareList, setCompareList, laptop._id)} className="w-4 h-4 text-blue-600" />
                          <span className="text-sm text-gray-600">Add to Compare</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 flex-1">
                          <div className="flex-1">
                            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer line-clamp-2">
                              {laptop.name}
                            </h2>
                            <div className="flex items-center gap-3 mb-4">
                              <div className="flex items-center bg-green-600 text-white px-2.5 py-1 rounded text-sm font-bold">
                                {laptop.rating || 4.5} <Star className="w-3.5 h-3.5 fill-white ml-1" />
                              </div>
                              <span className="text-sm text-gray-600">
                                1,234 Ratings • 567 Reviews
                              </span>
                            </div>
                            <ul className="space-y-2 text-sm text-gray-700">
                              {/* Backend specifications show */}
                              {laptop.specifications ? (
                                <>
                                  {laptop.specifications.processor && <li className="flex items-start gap-2"><span className="text-gray-400">•</span><span>{laptop.specifications.processor}</span></li>}
                                  {laptop.specifications.ram && <li className="flex items-start gap-2"><span className="text-gray-400">•</span><span>{laptop.specifications.ram} RAM</span></li>}
                                  {laptop.specifications.storage && <li className="flex items-start gap-2"><span className="text-gray-400">•</span><span>{laptop.specifications.storage} Storage</span></li>}
                                  {laptop.specifications.display && <li className="flex items-start gap-2"><span className="text-gray-400">•</span><span>{laptop.specifications.display}</span></li>}
                                  {laptop.specifications.graphics && <li className="flex items-start gap-2"><span className="text-gray-400">•</span><span>{laptop.specifications.graphics}</span></li>}
                                  {laptop.specifications.os && <li className="flex items-start gap-2"><span className="text-gray-400">•</span><span>{laptop.specifications.os}</span></li>}
                                  {laptop.specifications.weight && <li className="flex items-start gap-2"><span className="text-gray-400">•</span><span>{laptop.specifications.weight}</span></li>}
                                </>
                              ) : (
                                <li className="text-gray-500 italic">Specifications coming soon</li>
                              )}
                            </ul>
                          </div>

                          <div className="w-full lg:w-80 flex flex-col justify-start">
                            <div className="mb-5">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                                  ₹{laptop.price?.toLocaleString()}
                                </div>
                                <div className="flex items-center">
                                  <Shield className="w-5 h-5 text-blue-600" />
                                  <span className="text-sm text-gray-600 ml-1">Assured</span>
                                </div>
                              </div>
                              {laptop.originalPrice && (
                                <div className="flex items-center gap-3">
                                  <span className="text-base text-gray-500 line-through">
                                    ₹{laptop.originalPrice.toLocaleString()}
                                  </span>
                                  <span className="text-base sm:text-lg text-green-600 font-bold">
                                    {Math.round(((laptop.originalPrice - laptop.price) / laptop.originalPrice) * 100)}% off
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="space-y-3 mb-6">
                              {laptop.exchangeOffer > 0 && (
                                <p className="text-sm text-green-700 font-medium">
                                  Upto ₹{laptop.exchangeOffer.toLocaleString()} Off on Exchange
                                </p>
                              )}
                              <div className="inline-flex items-center bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                                {laptop.bankOffer || "Bank Offers Available"}
                              </div>
                            </div>

                            <div className="space-y-3">
                              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
                                Buy Now
                              </button>
                              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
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
            {filteredLaptops.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 sm:p-20 text-center">
                <Laptop className="w-32 h-32 text-gray-300 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-gray-900 mb-3">No laptops found</h3>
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