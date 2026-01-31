

// import React, { useState, useEffect, useRef } from "react";
// import {
//   Star,
//   Heart,
//   ShoppingCart,
//   ChevronRight,
//   X,
//   Shield,
//   Menu,
//   ChevronDown,
//   Check,
//   Truck,
//   CreditCard,
//   MapPin,
// } from "lucide-react";
// import { getProducts, createOrder } from "../../services/api";

// const brands = ["Apple", "Samsung", "OnePlus", "Google", "Xiaomi", "Vivo", "OPPO", "MOTOROLA", "Infinix"];

// const sortOptions = [
//   { value: "popularity", label: "Popularity" },
//   { value: "lowToHigh", label: "Price -- Low to High" },
//   { value: "highToLow", label: "Price -- High to Low" },
//   { value: "newest", label: "Newest First" },
// ];

// export default function AllMobiles() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [sortBy, setSortBy] = useState("popularity");
//   const [isSortOpen, setIsSortOpen] = useState(false);
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [favorites, setFavorites] = useState([]);
//   const [compareList, setCompareList] = useState([]);
//   const [showMoreBrands, setShowMoreBrands] = useState(false);
//   const [isFilterOpen, setIsFilterOpen] = useState(false);

//   // Cart & Checkout
//   const [cart, setCart] = useState({});
//   const [addingId, setAddingId] = useState(null);
//   const [addedId, setAddedId] = useState(null);
//   const [toast, setToast] = useState(null);
//   const [checkoutStep, setCheckoutStep] = useState(0);
//   const [selectedMobile, setSelectedMobile] = useState(null);

//   // Address & Payment states
//   const [addressForm, setAddressForm] = useState({
//     fullName: "",
//     mobile: "",
//     pincode: "",
//     locality: "",
//     fullAddress: "",
//   });
//   const [paymentMethod, setPaymentMethod] = useState("COD");

//   const dropdownRef = useRef(null);

//   // Load products from backend
//   useEffect(() => {
//     const fetchProducts = async () => {
//       setLoading(true);
//       try {
//         const data = await getProducts("Mobiles");
//         setProducts(data);
//       } catch (err) {
//         alert("Failed to load mobiles. Check backend connection.");
//         console.error(err);
//         setProducts([]);
//       }
//       setLoading(false);
//     };

//     fetchProducts();
//   }, []);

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

//   const clearAllFilters = () => setSelectedBrands([]);

//   const filteredMobiles = products
//     .filter((mobile) => selectedBrands.length === 0 || selectedBrands.includes(mobile.brand))
//     .sort((a, b) => {
//       if (sortBy === "lowToHigh") return a.price - b.price;
//       if (sortBy === "highToLow") return b.price - a.price;
//       if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
//       return 0;
//     });

//   const visibleBrands = showMoreBrands ? brands : brands.slice(0, 8);
//   const hasActiveFilters = selectedBrands.length > 0;
//   const activeFilterCount = selectedBrands.length;

//   const handleAddToCart = (mobile) => {
//     setAddingId(mobile._id);
//     setTimeout(() => {
//       setCart((prev) => ({ ...prev, [mobile._id]: (prev[mobile._id] || 0) + 1 }));
//       setAddingId(null);
//       setAddedId(mobile._id);
//       setToast({ message: `${mobile.name.split(" (")[0]} added to cart!` });
//       setTimeout(() => {
//         setAddedId(null);
//         setToast(null);
//       }, 2000);
//     }, 600);
//   };

//   const startCheckout = (mobile) => {
//     setSelectedMobile(mobile);
//     setCheckoutStep(1);
//   };

//   const proceedToSummary = () => setCheckoutStep(2);
//   const proceedToPayment = () => setCheckoutStep(3);

//   const completeOrder = async () => {
//     if (!selectedMobile) {
//       alert("No product selected");
//       return;
//     }

//     if (
//       !addressForm.fullName.trim() ||
//       !addressForm.mobile.trim() ||
//       !addressForm.pincode.trim() ||
//       !addressForm.fullAddress.trim()
//     ) {
//       alert("Please fill all required address fields");
//       return;
//     }

//     try {
//       // Token పూర్తిగా తీసేశాం — protect లేకపోతే పని చేస్తుంది
//       const token = ""; // ← ఇక్కడ ఖాళీగా ఉంచాం

//       const orderData = {
//         items: [
//           {
//             product: selectedMobile._id,
//             name: selectedMobile.name,
//             price: selectedMobile.price,
//             quantity: 1,
//             image: selectedMobile.images?.[0] || selectedMobile.image || "",
//           },
//         ],
//         address: {
//           fullName: addressForm.fullName.trim(),
//           mobile: addressForm.mobile.trim(),
//           pincode: addressForm.pincode.trim(),
//           locality: addressForm.locality.trim(),
//           address: addressForm.fullAddress.trim(),
//         },
//         paymentMethod,
//         subtotal: selectedMobile.price,
//         shippingCharge: 0,
//         totalAmount: Math.round(selectedMobile.price * 1.18),
//       };

//       console.log("Placing order without token");

//       const result = await createOrder(orderData, token);

//       console.log("Order placed successfully:", result);

//       alert(`Order Placed Successfully! Order ID: ${result.order?.orderId || result.orderId || "N/A"}`);

//       setCheckoutStep(4); // success screen
//     } catch (err) {
//       console.error("Order placement failed:", err);
//       alert(`Failed to place order: ${err.message || "Server error"}`);
//     }
//   };

//   const resetCheckout = () => {
//     setCheckoutStep(0);
//     setSelectedMobile(null);
//     setAddressForm({
//       fullName: "",
//       mobile: "",
//       pincode: "",
//       locality: "",
//       fullAddress: "",
//     });
//     setPaymentMethod("COD");
//   };

//   const basePrice = selectedMobile?.price || 0;
//   const gst = Math.round(basePrice * 0.18);
//   const totalAmount = basePrice + gst;

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <p className="text-3xl font-bold text-gray-600">Loading Mobiles...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       {/* Toast */}
//       {toast && (
//         <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-pulse">
//           <Check className="w-5 h-5" />
//           {toast.message}
//         </div>
//       )}

//       {/* Checkout Flow */}
//       {checkoutStep > 0 && (
//         <div className="fixed inset-0 bg-white z-50 flex flex-col">
//           <div className="sticky top-0 bg-white border-b px-4 py-4 flex items-center justify-between shadow-sm">
//             <button onClick={resetCheckout} className="p-2">
//               <X className="w-6 h-6" />
//             </button>
//             <h1 className="text-xl font-bold text-blue-600">SmartHub Checkout</h1>
//             <div className="w-10"></div>
//           </div>

//           {/* Address Step */}
//           {checkoutStep === 1 && (
//             <div className="flex-1 overflow-y-auto p-6">
//               <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
//                 <MapPin className="w-7 h-7 text-orange-500" /> Delivery Address
//               </h2>
//               <div className="space-y-4 max-w-2xl mx-auto">
//                 <input
//                   type="text"
//                   placeholder="Full Name *"
//                   value={addressForm.fullName}
//                   onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-4 text-lg focus:ring-2 focus:ring-orange-400"
//                   required
//                 />
//                 <input
//                   type="tel"
//                   placeholder="10-digit Mobile Number *"
//                   value={addressForm.mobile}
//                   onChange={(e) => setAddressForm({ ...addressForm, mobile: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-4 text-lg focus:ring-2 focus:ring-orange-400"
//                   required
//                 />
//                 <input
//                   type="text"
//                   placeholder="PIN Code *"
//                   value={addressForm.pincode}
//                   onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-4 text-lg focus:ring-2 focus:ring-orange-400"
//                   required
//                 />
//                 <input
//                   type="text"
//                   placeholder="Locality / Area (optional)"
//                   value={addressForm.locality}
//                   onChange={(e) => setAddressForm({ ...addressForm, locality: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-4 text-lg"
//                 />
//                 <textarea
//                   placeholder="Full Address (House No, Street, Landmark) *"
//                   rows="4"
//                   value={addressForm.fullAddress}
//                   onChange={(e) => setAddressForm({ ...addressForm, fullAddress: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-4 text-lg focus:ring-2 focus:ring-orange-400"
//                   required
//                 />
//               </div>
//               <button
//                 onClick={proceedToSummary}
//                 disabled={
//                   !addressForm.fullName.trim() ||
//                   !addressForm.mobile.trim() ||
//                   !addressForm.pincode.trim() ||
//                   !addressForm.fullAddress.trim()
//                 }
//                 className="w-full max-w-2xl mx-auto mt-8 bg-orange-500 text-white font-bold py-5 rounded-lg text-xl disabled:bg-gray-400 disabled:cursor-not-allowed transition"
//               >
//                 Continue
//               </button>
//             </div>
//           )}

//           {/* Summary Step */}
//           {checkoutStep === 2 && (
//             <div className="flex-1 overflow-y-auto p-6">
//               <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
//               <div className="bg-gray-50 rounded-lg p-6 mb-6 max-w-2xl mx-auto">
//                 <div className="flex gap-4 mb-6">
//                   <img
//                     src={selectedMobile?.images?.[0] || selectedMobile?.image || "https://via.placeholder.com/100"}
//                     alt={selectedMobile?.name}
//                     className="w-28 h-28 object-contain rounded-lg bg-white border"
//                   />
//                   <div className="flex-1">
//                     <p className="font-semibold text-lg">{selectedMobile?.name}</p>
//                     <p className="text-xl font-bold mt-2">₹{basePrice.toLocaleString()}</p>
//                   </div>
//                 </div>
//                 <div className="space-y-3 pt-4 border-t">
//                   <div className="flex justify-between text-lg">
//                     <span>Price</span>
//                     <span>₹{basePrice.toLocaleString()}</span>
//                   </div>
//                   <div className="flex justify-between text-lg">
//                     <span>GST (18%)</span>
//                     <span>₹{gst.toLocaleString()}</span>
//                   </div>
//                   <div className="flex justify-between text-green-600 text-lg">
//                     <span>Delivery</span>
//                     <span>FREE</span>
//                   </div>
//                   <div className="flex justify-between font-bold text-2xl pt-4 border-t">
//                     <span>Total</span>
//                     <span>₹{totalAmount.toLocaleString()}</span>
//                   </div>
//                 </div>
//               </div>
//               <button
//                 onClick={proceedToPayment}
//                 className="w-full max-w-2xl mx-auto bg-orange-500 text-white font-bold py-5 rounded-lg text-xl block transition hover:bg-orange-600"
//               >
//                 Continue to Payment
//               </button>
//             </div>
//           )}

//           {/* Payment Step */}
//           {checkoutStep === 3 && (
//             <div className="flex-1 overflow-y-auto p-6">
//               <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
//                 <CreditCard className="w-7 h-7 text-orange-500" /> Payment Method
//               </h2>
//               <p className="text-xl font-bold mb-8 text-center">Pay ₹{totalAmount.toLocaleString()}</p>
//               <div className="space-y-4 max-w-2xl mx-auto">
//                 <button
//                   onClick={() => setPaymentMethod("UPI")}
//                   className={`w-full p-5 border-2 rounded-lg text-xl font-medium flex items-center gap-4 transition-all ${
//                     paymentMethod === "UPI"
//                       ? "border-purple-600 bg-purple-50"
//                       : "border-gray-300 hover:border-purple-400"
//                   }`}
//                 >
//                   <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">
//                     U
//                   </div>
//                   UPI (PhonePe, Google Pay, BHIM, etc.)
//                 </button>

//                 <button
//                   onClick={() => setPaymentMethod("COD")}
//                   className={`w-full p-5 border-2 rounded-lg text-xl font-medium transition-all ${
//                     paymentMethod === "COD"
//                       ? "border-green-600 bg-green-50"
//                       : "border-gray-300 hover:border-green-400"
//                   }`}
//                 >
//                   Cash on Delivery (COD)
//                 </button>

//                 <button
//                   onClick={completeOrder}
//                   className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white font-bold py-5 rounded-lg text-xl transition"
//                 >
//                   Place Order
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Success Step */}
//           {checkoutStep === 4 && (
//             <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
//               <Check className="w-32 h-32 text-green-600 mb-8 animate-bounce" />
//               <h2 className="text-4xl font-bold text-green-600 mb-4">Order Confirmed!</h2>
//               <Truck className="w-40 h-40 text-gray-400 mb-8" />
//               <p className="text-2xl font-bold mb-4">Thank you for your order!</p>
//               <p className="text-lg text-gray-600 mb-8">Estimated Delivery: 3-5 Days</p>
//               <button
//                 onClick={resetCheckout}
//                 className="w-full max-w-lg bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 rounded-lg text-xl transition"
//               >
//                 Continue Shopping
//               </button>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Main Products Page */}
//       <div className="max-w-7xl mx-auto px-4 py-6">
//         <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
//           <span className="hover:text-blue-600 cursor-pointer">Home</span>
//           <ChevronRight className="w-4 h-4" />
//           <span className="font-medium">Mobiles</span>
//         </div>

//         <div className="lg:hidden mb-6">
//           <button
//             onClick={() => setIsFilterOpen(true)}
//             className="w-full flex items-center justify-center gap-3 bg-white px-6 py-4 rounded-lg shadow border font-medium"
//           >
//             <Menu className="w-5 h-5" />
//             Filters
//             {hasActiveFilters && <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm">{activeFilterCount}</span>}
//           </button>
//         </div>

//         <div className="flex gap-8">
//           {/* Filters Sidebar */}
//           <aside className={`${isFilterOpen ? "fixed inset-0 z-40 bg-white p-6 overflow-y-auto" : "hidden"} lg:block w-64 flex-shrink-0`}>
//             <div className="bg-white rounded-lg shadow p-6 sticky top-4">
//               <div className="flex justify-between items-center mb-6">
//                 <h3 className="font-bold text-lg">Filters</h3>
//                 {hasActiveFilters && (
//                   <button onClick={clearAllFilters} className="text-blue-600 text-sm">CLEAR ALL</button>
//                 )}
//               </div>
//               <div>
//                 <h4 className="font-semibold mb-4">Brand</h4>
//                 <div className="space-y-3">
//                   {visibleBrands.map((brand) => (
//                     <label key={brand} className="flex items-center gap-3 cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={selectedBrands.includes(brand)}
//                         onChange={() => toggleArray(selectedBrands, setSelectedBrands, brand)}
//                         className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
//                       />
//                       <span>{brand}</span>
//                     </label>
//                   ))}
//                 </div>
//                 {brands.length > 8 && (
//                   <button
//                     onClick={() => setShowMoreBrands(!showMoreBrands)}
//                     className="text-blue-600 text-sm mt-4 hover:underline"
//                   >
//                     {showMoreBrands ? "Show Less" : `${brands.length - 8} More`}
//                   </button>
//                 )}
//               </div>
//             </div>
//           </aside>

//           {/* Products Grid */}
//           <div className="flex-1">
//             <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//               <div>
//                 <h1 className="text-2xl font-bold">Mobiles</h1>
//                 <p className="text-sm text-gray-600">Showing {filteredMobiles.length} products</p>
//               </div>
//               <div ref={dropdownRef} className="relative w-full md:w-64">
//                 <button
//                   onClick={() => setIsSortOpen(!isSortOpen)}
//                   className="w-full flex justify-between items-center border rounded-lg px-4 py-3 hover:border-orange-400 transition"
//                 >
//                   Sort by: {currentSortLabel}
//                   <ChevronDown className="w-5 h-5" />
//                 </button>
//                 {isSortOpen && (
//                   <div className="absolute top-full mt-2 w-full bg-white border rounded-lg shadow-lg z-10">
//                     {sortOptions.map((opt) => (
//                       <button
//                         key={opt.value}
//                         onClick={() => {
//                           setSortBy(opt.value);
//                           setIsSortOpen(false);
//                         }}
//                         className="w-full text-left px-4 py-3 hover:bg-gray-100 transition"
//                       >
//                         {opt.label}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="space-y-8">
//               {filteredMobiles.map((mobile) => (
//                 <div key={mobile._id} className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow">
//                   <div className="p-6 flex flex-col md:flex-row gap-6">
//                     {/* Image Section */}
//                     <div className="relative w-full md:w-64 flex-shrink-0">
//                       <div className="aspect-square relative bg-gray-50 rounded-lg">
//                         {mobile.badge && (
//                           <span className="absolute top-2 left-2 bg-orange-500 text-white px-3 py-1 rounded text-sm font-bold">
//                             {mobile.badge}
//                           </span>
//                         )}
//                         <button
//                           onClick={() => toggleArray(favorites, setFavorites, mobile._id)}
//                           className="absolute top-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
//                         >
//                           <Heart
//                             className={`w-6 h-6 ${
//                               favorites.includes(mobile._id) ? "fill-red-500 text-red-500" : "text-gray-500"
//                             }`}
//                           />
//                         </button>
//                         <img
//                           src={mobile.images?.[0] || "https://via.placeholder.com/300"}
//                           alt={mobile.name}
//                           className="w-full h-full object-contain p-4"
//                         />
//                       </div>
//                       <div className="mt-4 flex items-center justify-center gap-2">
//                         <input
//                           type="checkbox"
//                           checked={compareList.includes(mobile._id)}
//                           onChange={() => toggleArray(compareList, setCompareList, mobile._id)}
//                           className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
//                         />
//                         <span className="text-sm text-gray-700">Add to Compare</span>
//                       </div>
//                     </div>

//                     {/* Details */}
//                     <div className="flex-1">
//                       <h2 className="text-xl font-semibold mb-3">{mobile.name}</h2>
//                       <div className="flex items-center gap-3 mb-4">
//                         <span className="bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1 text-sm font-medium">
//                           {mobile.rating || 4.5} <Star className="w-4 h-4 fill-white" />
//                         </span>
//                         <span className="text-gray-600 text-sm">
//                           {mobile.reviews || 0} Ratings
//                         </span>
//                       </div>
//                       <ul className="space-y-2 mb-6 text-gray-700">
//                         {(mobile.specifications?.ram
//                           ? [
//                               `${mobile.specifications.ram} RAM`,
//                               `${mobile.specifications.storage} Storage`,
//                               mobile.specifications.display,
//                               mobile.specifications.processor,
//                             ]
//                           : mobile.specs || []
//                         ).map((spec, i) => (
//                           <li key={i} className="flex items-start gap-2">
//                             <span className="text-gray-500">•</span>
//                             <span>{spec}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Price & Actions */}
//                     <div className="w-full md:w-80">
//                       <div className="mb-6">
//                         <div className="flex items-center gap-3 mb-2">
//                           <span className="text-3xl font-bold">₹{mobile.price?.toLocaleString()}</span>
//                           <Shield className="w-6 h-6 text-blue-600" />
//                         </div>
//                         {mobile.originalPrice && (
//                           <>
//                             <div className="flex items-center gap-3">
//                               <span className="line-through text-gray-500">₹{mobile.originalPrice.toLocaleString()}</span>
//                               <span className="text-green-600 font-bold">
//                                 {Math.round(((mobile.originalPrice - mobile.price) / mobile.originalPrice) * 100)}% off
//                               </span>
//                             </div>
//                             {mobile.exchangeOffer > 0 && (
//                               <p className="text-green-700 mt-3 text-sm">
//                                 Upto ₹{mobile.exchangeOffer.toLocaleString()} off on Exchange
//                               </p>
//                             )}
//                           </>
//                         )}
//                       </div>

//                       <div className="space-y-3">
//                         <button
//                           onClick={() => startCheckout(mobile)}
//                           className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg text-lg transition shadow-md"
//                         >
//                           Buy Now
//                         </button>
//                         <button
//                           onClick={() => handleAddToCart(mobile)}
//                           disabled={addingId === mobile._id}
//                           className={`w-full font-bold py-4 rounded-lg text-lg flex items-center justify-center gap-3 transition shadow-md ${
//                             addedId === mobile._id
//                               ? "bg-green-600 text-white"
//                               : "bg-orange-500 hover:bg-orange-600 text-white"
//                           }`}
//                         >
//                           <ShoppingCart className="w-6 h-6" />
//                           {addingId === mobile._id
//                             ? "Adding..."
//                             : addedId === mobile._id
//                             ? "Added ✓"
//                             : "Add to Cart"}
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect, useRef } from "react";
import {
  Star,
  Heart,
  ShoppingCart,
  ChevronRight,
  X,
  Shield,
  Menu,
  ChevronDown,
  Check,
  Truck,
  CreditCard,
  MapPin,
} from "lucide-react";
import { getProducts, createOrder } from "../../services/api";

const brands = ["Apple", "Samsung", "OnePlus", "Google", "Xiaomi", "Vivo", "OPPO", "MOTOROLA", "Infinix"];

const sortOptions = [
  { value: "popularity", label: "Popularity" },
  { value: "lowToHigh", label: "Price -- Low to High" },
  { value: "highToLow", label: "Price -- High to Low" },
  { value: "newest", label: "Newest First" },
];

export default function AllMobiles() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("popularity");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });
  const [compareList, setCompareList] = useState([]);
  const [showMoreBrands, setShowMoreBrands] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Cart & Checkout
  const [cart, setCart] = useState({});
  const [addingId, setAddingId] = useState(null);
  const [addedId, setAddedId] = useState(null);
  const [toast, setToast] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [selectedMobile, setSelectedMobile] = useState(null);

  // Address & Payment states
  const [addressForm, setAddressForm] = useState({
    fullName: "",
    mobile: "",
    pincode: "",
    locality: "",
    fullAddress: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const dropdownRef = useRef(null);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Load products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getProducts("Mobiles");
        setProducts(data);
      } catch (err) {
        alert("Failed to load mobiles. Check backend connection.");
        console.error(err);
        setProducts([]);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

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

  const clearAllFilters = () => setSelectedBrands([]);

  const filteredMobiles = products
    .filter((mobile) => selectedBrands.length === 0 || selectedBrands.includes(mobile.brand))
    .sort((a, b) => {
      if (sortBy === "lowToHigh") return a.price - b.price;
      if (sortBy === "highToLow") return b.price - a.price;
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  const visibleBrands = showMoreBrands ? brands : brands.slice(0, 8);
  const hasActiveFilters = selectedBrands.length > 0;
  const activeFilterCount = selectedBrands.length;

  const handleAddToCart = (mobile) => {
    setAddingId(mobile._id);
    setTimeout(() => {
      setCart((prev) => ({ ...prev, [mobile._id]: (prev[mobile._id] || 0) + 1 }));
      setAddingId(null);
      setAddedId(mobile._id);
      setToast({ message: `${mobile.name.split(" (")[0]} added to cart!` });
      setTimeout(() => {
        setAddedId(null);
        setToast(null);
      }, 2000);
    }, 600);
  };

  const toggleWishlist = (mobile) => {
    const isInWishlist = wishlist.includes(mobile._id);

    setWishlist((prev) =>
      isInWishlist
        ? prev.filter((id) => id !== mobile._id)
        : [...prev, mobile._id]
    );

    setToast({
      message: isInWishlist
        ? `${mobile.name.split(" (")[0]} removed from wishlist`
        : `${mobile.name.split(" (")[0]} added to wishlist! ❤️`,
    });

    setTimeout(() => setToast(null), 2200);
  };

  const startCheckout = (mobile) => {
    setSelectedMobile(mobile);
    setCheckoutStep(1);
  };

  const proceedToSummary = () => setCheckoutStep(2);
  const proceedToPayment = () => setCheckoutStep(3);

  const completeOrder = async () => {
    if (!selectedMobile) {
      alert("No product selected");
      return;
    }

    if (
      !addressForm.fullName.trim() ||
      !addressForm.mobile.trim() ||
      !addressForm.pincode.trim() ||
      !addressForm.fullAddress.trim()
    ) {
      alert("Please fill all required address fields");
      return;
    }

    try {
      const token = ""; // ← no auth for now

      const orderData = {
        items: [
          {
            product: selectedMobile._id,
            name: selectedMobile.name,
            price: selectedMobile.price,
            quantity: 1,
            image: selectedMobile.images?.[0] || selectedMobile.image || "",
          },
        ],
        address: {
          fullName: addressForm.fullName.trim(),
          mobile: addressForm.mobile.trim(),
          pincode: addressForm.pincode.trim(),
          locality: addressForm.locality.trim(),
          address: addressForm.fullAddress.trim(),
        },
        paymentMethod,
        subtotal: selectedMobile.price,
        shippingCharge: 0,
        totalAmount: Math.round(selectedMobile.price * 1.18),
      };

      console.log("Placing order without token");
      const result = await createOrder(orderData, token);

      console.log("Order placed successfully:", result);

      alert(`Order Placed Successfully! Order ID: ${result.order?.orderId || result.orderId || "N/A"}`);

      setCheckoutStep(4); // success screen
    } catch (err) {
      console.error("Order placement failed:", err);
      alert(`Failed to place order: ${err.message || "Server error"}`);
    }
  };

  const resetCheckout = () => {
    setCheckoutStep(0);
    setSelectedMobile(null);
    setAddressForm({
      fullName: "",
      mobile: "",
      pincode: "",
      locality: "",
      fullAddress: "",
    });
    setPaymentMethod("COD");
  };

  const basePrice = selectedMobile?.price || 0;
  const gst = Math.round(basePrice * 0.18);
  const totalAmount = basePrice + gst;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-3xl font-bold text-gray-600">Loading Mobiles...</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-pulse">
          <Check className="w-5 h-5" />
          {toast.message}
        </div>
      )}

      {/* Checkout Flow */}
      {checkoutStep > 0 && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col">
          <div className="sticky top-0 bg-white border-b px-4 py-4 flex items-center justify-between shadow-sm">
            <button onClick={resetCheckout} className="p-2">
              <X className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-blue-600">SmartHub Checkout</h1>
            <div className="w-10"></div>
          </div>

          {/* Address Step */}
          {checkoutStep === 1 && (
            <div className="flex-1 overflow-y-auto p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <MapPin className="w-7 h-7 text-orange-500" /> Delivery Address
              </h2>
              <div className="space-y-4 max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={addressForm.fullName}
                  onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-4 text-lg focus:ring-2 focus:ring-orange-400"
                  required
                />
                <input
                  type="tel"
                  placeholder="10-digit Mobile Number *"
                  value={addressForm.mobile}
                  onChange={(e) => setAddressForm({ ...addressForm, mobile: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-4 text-lg focus:ring-2 focus:ring-orange-400"
                  required
                />
                <input
                  type="text"
                  placeholder="PIN Code *"
                  value={addressForm.pincode}
                  onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-4 text-lg focus:ring-2 focus:ring-orange-400"
                  required
                />
                <input
                  type="text"
                  placeholder="Locality / Area (optional)"
                  value={addressForm.locality}
                  onChange={(e) => setAddressForm({ ...addressForm, locality: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-4 text-lg"
                />
                <textarea
                  placeholder="Full Address (House No, Street, Landmark) *"
                  rows="4"
                  value={addressForm.fullAddress}
                  onChange={(e) => setAddressForm({ ...addressForm, fullAddress: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-4 text-lg focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>
              <button
                onClick={proceedToSummary}
                disabled={
                  !addressForm.fullName.trim() ||
                  !addressForm.mobile.trim() ||
                  !addressForm.pincode.trim() ||
                  !addressForm.fullAddress.trim()
                }
                className="w-full max-w-2xl mx-auto mt-8 bg-orange-500 text-white font-bold py-5 rounded-lg text-xl disabled:bg-gray-400 disabled:cursor-not-allowed transition"
              >
                Continue
              </button>
            </div>
          )}

          {/* Summary Step */}
          {checkoutStep === 2 && (
            <div className="flex-1 overflow-y-auto p-6">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-6 max-w-2xl mx-auto">
                <div className="flex gap-4 mb-6">
                  <img
                    src={selectedMobile?.images?.[0] || selectedMobile?.image || "https://via.placeholder.com/100"}
                    alt={selectedMobile?.name}
                    className="w-28 h-28 object-contain rounded-lg bg-white border"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-lg">{selectedMobile?.name}</p>
                    <p className="text-xl font-bold mt-2">₹{basePrice.toLocaleString()}</p>
                  </div>
                </div>
                <div className="space-y-3 pt-4 border-t">
                  <div className="flex justify-between text-lg">
                    <span>Price</span>
                    <span>₹{basePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span>GST (18%)</span>
                    <span>₹{gst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-green-600 text-lg">
                    <span>Delivery</span>
                    <span>FREE</span>
                  </div>
                  <div className="flex justify-between font-bold text-2xl pt-4 border-t">
                    <span>Total</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={proceedToPayment}
                className="w-full max-w-2xl mx-auto bg-orange-500 text-white font-bold py-5 rounded-lg text-xl block transition hover:bg-orange-600"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {/* Payment Step */}
          {checkoutStep === 3 && (
            <div className="flex-1 overflow-y-auto p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <CreditCard className="w-7 h-7 text-orange-500" /> Payment Method
              </h2>
              <p className="text-xl font-bold mb-8 text-center">Pay ₹{totalAmount.toLocaleString()}</p>
              <div className="space-y-4 max-w-2xl mx-auto">
                <button
                  onClick={() => setPaymentMethod("UPI")}
                  className={`w-full p-5 border-2 rounded-lg text-xl font-medium flex items-center gap-4 transition-all ${
                    paymentMethod === "UPI"
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-300 hover:border-purple-400"
                  }`}
                >
                  <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">
                    U
                  </div>
                  UPI (PhonePe, Google Pay, BHIM, etc.)
                </button>

                <button
                  onClick={() => setPaymentMethod("COD")}
                  className={`w-full p-5 border-2 rounded-lg text-xl font-medium transition-all ${
                    paymentMethod === "COD"
                      ? "border-green-600 bg-green-50"
                      : "border-gray-300 hover:border-green-400"
                  }`}
                >
                  Cash on Delivery (COD)
                </button>

                <button
                  onClick={completeOrder}
                  className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white font-bold py-5 rounded-lg text-xl transition"
                >
                  Place Order
                </button>
              </div>
            </div>
          )}

          {/* Success Step */}
          {checkoutStep === 4 && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <Check className="w-32 h-32 text-green-600 mb-8 animate-bounce" />
              <h2 className="text-4xl font-bold text-green-600 mb-4">Order Confirmed!</h2>
              <Truck className="w-40 h-40 text-gray-400 mb-8" />
              <p className="text-2xl font-bold mb-4">Thank you for your order!</p>
              <p className="text-lg text-gray-600 mb-8">Estimated Delivery: 3-5 Days</p>
              <button
                onClick={resetCheckout}
                className="w-full max-w-lg bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 rounded-lg text-xl transition"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Products Page */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <span className="hover:text-blue-600 cursor-pointer">Home</span>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium">Mobiles</span>
        </div>

        <div className="lg:hidden mb-6">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="w-full flex items-center justify-center gap-3 bg-white px-6 py-4 rounded-lg shadow border font-medium"
          >
            <Menu className="w-5 h-5" />
            Filters
            {hasActiveFilters && <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm">{activeFilterCount}</span>}
          </button>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className={`${isFilterOpen ? "fixed inset-0 z-40 bg-white p-6 overflow-y-auto" : "hidden"} lg:block w-64 flex-shrink-0`}>
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Filters</h3>
                {hasActiveFilters && (
                  <button onClick={clearAllFilters} className="text-blue-600 text-sm">CLEAR ALL</button>
                )}
              </div>
              <div>
                <h4 className="font-semibold mb-4">Brand</h4>
                <div className="space-y-3">
                  {visibleBrands.map((brand) => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleArray(selectedBrands, setSelectedBrands, brand)}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
                {brands.length > 8 && (
                  <button
                    onClick={() => setShowMoreBrands(!showMoreBrands)}
                    className="text-blue-600 text-sm mt-4 hover:underline"
                  >
                    {showMoreBrands ? "Show Less" : `${brands.length - 8} More`}
                  </button>
                )}
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold">Mobiles</h1>
                <p className="text-sm text-gray-600">Showing {filteredMobiles.length} products</p>
              </div>
              <div ref={dropdownRef} className="relative w-full md:w-64">
                <button
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="w-full flex justify-between items-center border rounded-lg px-4 py-3 hover:border-orange-400 transition"
                >
                  Sort by: {currentSortLabel}
                  <ChevronDown className="w-5 h-5" />
                </button>
                {isSortOpen && (
                  <div className="absolute top-full mt-2 w-full bg-white border rounded-lg shadow-lg z-10">
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setSortBy(opt.value);
                          setIsSortOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-gray-100 transition"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-8">
              {filteredMobiles.map((mobile) => (
                <div key={mobile._id} className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow">
                  <div className="p-6 flex flex-col md:flex-row gap-6">
                    {/* Image Section */}
                    <div className="relative w-full md:w-64 flex-shrink-0">
                      <div className="aspect-square relative bg-gray-50 rounded-lg">
                        {mobile.badge && (
                          <span className="absolute top-2 left-2 bg-orange-500 text-white px-3 py-1 rounded text-sm font-bold">
                            {mobile.badge}
                          </span>
                        )}
                        <button
                          onClick={() => toggleWishlist(mobile)}
                          className="absolute top-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
                          title={wishlist.includes(mobile._id) ? "Remove from Wishlist" : "Add to Wishlist"}
                        >
                          <Heart
                            className={`w-6 h-6 transition-colors ${
                              wishlist.includes(mobile._id)
                                ? "fill-red-500 text-red-500"
                                : "text-gray-500 hover:text-red-400"
                            }`}
                          />
                        </button>
                        <img
                          src={mobile.images?.[0] || "https://via.placeholder.com/300"}
                          alt={mobile.name}
                          className="w-full h-full object-contain p-4"
                        />
                      </div>
                      <div className="mt-4 flex items-center justify-center gap-2">
                        <input
                          type="checkbox"
                          checked={compareList.includes(mobile._id)}
                          onChange={() => toggleArray(compareList, setCompareList, mobile._id)}
                          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">Add to Compare</span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <h2 className="text-xl font-semibold mb-3">{mobile.name}</h2>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1 text-sm font-medium">
                          {mobile.rating || 4.5} <Star className="w-4 h-4 fill-white" />
                        </span>
                        <span className="text-gray-600 text-sm">
                          {mobile.reviews || 0} Ratings
                        </span>
                      </div>
                      <ul className="space-y-2 mb-6 text-gray-700">
                        {(mobile.specifications?.ram
                          ? [
                              `${mobile.specifications.ram} RAM`,
                              `${mobile.specifications.storage} Storage`,
                              mobile.specifications.display,
                              mobile.specifications.processor,
                            ]
                          : mobile.specs || []
                        ).map((spec, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-gray-500">•</span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price & Actions */}
                    <div className="w-full md:w-80">
                      <div className="mb-6">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-3xl font-bold">₹{mobile.price?.toLocaleString()}</span>
                          <Shield className="w-6 h-6 text-blue-600" />
                        </div>
                        {mobile.originalPrice && (
                          <>
                            <div className="flex items-center gap-3">
                              <span className="line-through text-gray-500">₹{mobile.originalPrice.toLocaleString()}</span>
                              <span className="text-green-600 font-bold">
                                {Math.round(((mobile.originalPrice - mobile.price) / mobile.originalPrice) * 100)}% off
                              </span>
                            </div>
                            {mobile.exchangeOffer > 0 && (
                              <p className="text-green-700 mt-3 text-sm">
                                Upto ₹{mobile.exchangeOffer.toLocaleString()} off on Exchange
                              </p>
                            )}
                          </>
                        )}
                      </div>

                      <div className="space-y-3">
                        <button
                          onClick={() => startCheckout(mobile)}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg text-lg transition shadow-md"
                        >
                          Buy Now
                        </button>
                        <button
                          onClick={() => handleAddToCart(mobile)}
                          disabled={addingId === mobile._id}
                          className={`w-full font-bold py-4 rounded-lg text-lg flex items-center justify-center gap-3 transition shadow-md ${
                            addedId === mobile._id
                              ? "bg-green-600 text-white"
                              : "bg-orange-500 hover:bg-orange-600 text-white"
                          }`}
                        >
                          <ShoppingCart className="w-6 h-6" />
                          {addingId === mobile._id
                            ? "Adding..."
                            : addedId === mobile._id
                            ? "Added ✓"
                            : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}