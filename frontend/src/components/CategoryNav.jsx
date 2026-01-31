// // src/components/CategoryNav.jsx
// import React, { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom"; // ← ముఖ్యమైన import!
// import { Tag, ChevronDown } from "lucide-react";

// const categories = [
//   {
//     name: "Mobiles",
//     image: "https://media.gettyimages.com/id/667551474/vector/touchscreen-phone-icon-on-shiny-color-circle-buttons.jpg?s=1024x1024&w=gi&k=20&c=ukk-762HIJCxGkomVTJl1JthCXpixh8hYbylrLd0cAU=",
//   },
//   {
//     name: "Laptops",
//     image: "https://media.gettyimages.com/id/668040796/vector/laptop-icon-on-shiny-color-circle-buttons.jpg?s=1024x1024&w=gi&k=20&c=HK2DKJpMjecWiiw98NbsHRloHNZGxDnx2spYZVYldMc=",
//   },
//   {
//     name: "Tablets",
//     image: "https://media.istockphoto.com/id/626070202/vector/tablet-icon-on-flat-color-circle-buttons.jpg?s=1024x1024&w=is&k=20&c=y0df3j_VDAhMi_lvLMXebNy34Ixamcu4JcvZxS8Emik=",
//   },
//   {
//     name: "Gadgets",
//     image: "https://static.vecteezy.com/system/resources/previews/050/887/749/non_2x/notebook-smart-watch-headphone-the-accessories-of-technology-in-cartoon-character-free-vector.jpg",
//   },
//   {
//     name: "Accessories",
//     image: "https://img.freepik.com/premium-vector/set-10-computer-parts-icons-as-monitor-keyboard-mouse_313674-23062.jpg",
//   },
// ];

// // Subcategory → Route mapping
// const subCategoryRoutes = {
//   Mobiles: {
//     "All Mobiles": "/Allmobiles",
//     "Android Phones": "/mobiles/android",
//     "iPhones": "/mobiles/iphone",
//     "5G Mobiles": "/mobiles/5g",
//     "Budget Phones": "/mobiles/budget",
//     "Gaming Phones": "/mobiles/gaming",
//   },
//   Laptops: {
//     "Gaming Laptops": "/laptops/gaming",
//     "Business Laptops": "/laptops/business",
//     "Student Laptops": "/laptops/student",
//     "Ultrabooks": "/laptops/ultrabook",
//     "2-in-1 Laptops": "/laptops/2in1",
//   },
//   Tablets: {
//     "Android Tablets": "/tablets/android",
//     "iPads": "/tablets/ipad",
//     "Kids Tablets": "/tablets/kids",
//     "Drawing Tablets": "/tablets/drawing",
//     "Premium Tablets": "/tablets/premium",
//   },
//   Gadgets: {
//     "Smart Watches": "/gadgets/smartwatches",
//     "Headphones": "/gadgets/headphones",
//     "Speakers": "/gadgets/speakers",
//     "Power Banks": "/gadgets/powerbanks",
//     "Fitness Bands": "/gadgets/fitnessbands",
//     "Smart Cameras": "/gadgets/smartcameras",
//   },
//   Accessories: {
//     "Chargers": "/accessories/chargers",
//     "Cables": "/accessories/cables",
//     "Mouse": "/accessories/mouse",
//     "Keyboards": "/accessories/keyboards",
//     "Laptop Bags": "/accessories/laptopbags",
//     "Screen Protectors": "/accessories/screenprotectors",
//   },
// };

// export default function CategoryNav() {
//   const [openCategory, setOpenCategory] = useState(null);
//   const [isTouchDevice, setIsTouchDevice] = useState(false);
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const touch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
//     setIsTouchDevice(touch);
//   }, []);

//   useEffect(() => {
//     if (!isTouchDevice || !openCategory) return;

//     const handleOutsideClick = (e) => {
//       if (containerRef.current && !containerRef.current.contains(e.target)) {
//         setOpenCategory(null);
//       }
//     };

//     document.addEventListener("click", handleOutsideClick);
//     return () => document.removeEventListener("click", handleOutsideClick);
//   }, [openCategory, isTouchDevice]);

//   return (
//     <div className="bg-gradient-to-r from-gray-50 to-white border-t border-b border-gray-100">
//       <div className="max-w-7xl mx-auto px-4 py-4">
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
//           <div className="flex items-center gap-2 text-gray-700 font-semibold">
//             <Tag className="w-5 h-5 text-blue-600" />
//             <span className="text-sm md:text-base">SHOP BY CATEGORY</span>
//           </div>

//           <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
//             <span className="font-medium text-gray-800">Today's Deals:</span>
//             <span className="text-red-600 font-semibold">60% OFF on Laptops</span>
//             <span className="text-green-600 font-semibold">Free AirPods with iPhone</span>
//             <span className="text-purple-600 font-semibold">Extra ₹2000 OFF</span>
//           </div>
//         </div>

//         <div ref={containerRef} className="relative z-20">
//           {/* Category Icons */}
//           <div className="flex justify-start md:justify-center gap-6 md:gap-10 overflow-x-auto scrollbar-hide py-4">
//             {categories.map((cat) => (
//               <div
//                 key={cat.name}
//                 className="flex flex-col items-center min-w-[110px] group cursor-pointer select-none"
//                 onMouseEnter={() => !isTouchDevice && setOpenCategory(cat.name)}
//                 onClick={() => isTouchDevice && setOpenCategory(openCategory === cat.name ? null : cat.name)}
//               >
//                 <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-white to-gray-100 shadow-lg p-3 hover:shadow-2xl hover:scale-110 transition-all duration-300 border border-gray-200 group-hover:border-blue-400">
//                   <img
//                     src={cat.image}
//                     alt={cat.name}
//                     className="w-full h-full object-contain drop-shadow-md"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
//                 </div>

//                 <div className="mt-3 flex items-center gap-1.5">
//                   <span className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
//                     {cat.name}
//                   </span>
//                   <ChevronDown
//                     size={16}
//                     className={`text-gray-500 transition-transform duration-200 ${
//                       openCategory === cat.name ? "rotate-180" : ""
//                     }`}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Dropdown with Real Navigation Links */}
//           {openCategory && subCategoryRoutes[openCategory] && (
//             <div
//               className="absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-white shadow-2xl rounded-3xl border border-gray-200 w-96 max-w-[95vw] py-8 z-50"
//               onMouseEnter={() => !isTouchDevice && setOpenCategory(openCategory)}
//               onMouseLeave={() => !isTouchDevice && setOpenCategory(null)}
//             >
//               <div className="px-8 pb-6 mb-6 border-b border-gray-200">
//                 <h4 className="font-bold text-gray-900 text-2xl text-center">
//                   Popular in {openCategory}
//                 </h4>
//               </div>

//               <div className="grid grid-cols-2 gap-5 px-8">
//                 {Object.entries(subCategoryRoutes[openCategory]).map(([label, path]) => (
//                   <Link
//                     key={label}
//                     to={path}
//                     className="flex items-center justify-between px-6 py-5 rounded-2xl hover:bg-blue-50 transition-all duration-200 group/item"
//                     onClick={() => isTouchDevice && setOpenCategory(null)} // Mobile లో close
//                   >
//                     <span className="text-gray-700 group-hover/item:text-blue-600 font-medium text-lg">
//                       {label}
//                     </span>
//                     <ChevronDown className="w-5 h-5 text-gray-400 group-hover/item:text-blue-600 rotate-270 transition-all" />
//                   </Link>
//                 ))}
//               </div>

//               {/* View All Link */}
//               <div className="mt-8 pt-6 border-t border-gray-200 px-8">
//                 <Link
//                   to={subCategoryRoutes[openCategory]["All Mobiles"] || `/category/${openCategory.toLowerCase()}`}
//                   className="block text-center text-blue-600 font-bold text-xl hover:bg-blue-50 py-5 rounded-2xl transition"
//                   onClick={() => isTouchDevice && setOpenCategory(null)}
//                 >
//                   View All {openCategory} →
//                 </Link>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       <style jsx>{`
//         .scrollbar-hide::-webkit-scrollbar { display: none; }
//         .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </div>
//   );
// }


// src/components/CategoryNav.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Tag } from "lucide-react";

const categories = [
  {
    name: "Mobiles",
    path: "/mobiles", // ← Clean URL (Allmobiles కాదు)
    image: "https://www.shutterstock.com/image-vector/minimalist-smartphone-icons-black-white-260nw-2581464271.jpg",
  },
  {
    name: "Laptops",
    path: "/laptops",
    image: "https://media.istockphoto.com/id/1265077508/vector/flat-minimal-laptop-icon-on-white-background.jpg?s=612x612&w=is&k=20&c=F5Of0Kz1sFZja_hnl18vX1o8Yhigal2ps2jCp39Wpe0=",
  },
  {
    name: "Tablets",
    path: "/tablets",
    image: "https://www.shutterstock.com/image-illustration/flat-design-black-white-laptop-260nw-2661252433.jpg",
  },
  {
    name: "Gadgets",
    path: "/gadgets",
    image: "https://static.vecteezy.com/system/resources/thumbnails/073/778/919/small/flat-photography-camera-icons-bundle-in-minimal-style-for-professional-graphic-use-vector.jpg",
  },
  {
    name: "Accessories",
    path: "/accessories",
    image: "https://thumbs.dreamstime.com/b/vector-black-pc-components-icons-set-34169387.jpg",
  },
];

export default function CategoryNav() {
  return (
    <div className="bg-white border-t border-b border-gray-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div className="flex items-center gap-3 text-gray-800 font-bold text-lg">
            <Tag className="w-6 h-6 text-blue-600" />
            <span>SHOP BY CATEGORY</span>
          </div>

          <div className="hidden md:flex flex-wrap items-center gap-4 text-sm">
            <span className="font-semibold text-gray-700">Today's Deals:</span>
            <span className="text-red-600 font-bold">60% OFF on Laptops</span>
            <span className="text-green-600 font-bold">Free AirPods with iPhone</span>
            <span className="text-purple-600 font-bold">Extra ₹2000 OFF</span>
          </div>
        </div>

        {/* Mobile View - Horizontal Scroll */}
        <div className="flex lg:hidden gap-8 overflow-x-auto scrollbar-hide py-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.path}
              className="flex flex-col items-center min-w-[100px] group transition-all duration-200"
            >
              <div className="w-20 h-20 rounded-full bg-white shadow-md hover:shadow-xl border-2 border-gray-100 hover:border-blue-500 p-4 transition-all duration-300">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <span className="mt-3 text-sm font-medium text-gray-800 group-hover:text-blue-600">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Desktop View - Centered */}
        <div className="hidden lg:flex justify-center gap-12">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.path}
              className="flex flex-col items-center group transition-all duration-300 hover:scale-110"
            >
              <div className="w-20 h-20 rounded-full bg-white shadow-md hover:shadow-xl border-2 border-gray-100 hover:border-blue-500 p-4 transition-all">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <span className="mt-3 text-sm font-medium text-gray-800 group-hover:text-blue-600">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Scrollbar Hide - Normal Style */}
      <style>
{`
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`}
      </style>
    </div>
  );
}