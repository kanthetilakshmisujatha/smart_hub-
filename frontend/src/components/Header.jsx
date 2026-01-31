// // src/components/Header.jsx
// import React, { useState } from "react";
// import {
//   Search,
//   MapPin,
//   ShoppingCart,
//   User,
//   ChevronDown,
//   Menu,
//   Package,
//   Heart,
//   Star,
//   Gift,
//   Truck,
//   Shield,
//   Clock,
//   Bell,
//   Home,
//   X,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import logo from "../assets/logo1.png";
// export default function Header() {
//   const [accountDropdownOpen, setAccountDropdownOpen] = React.useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [locationModalOpen, setLocationModalOpen] = useState(false);
//   const [selectedLocation, setSelectedLocation] = useState("Select Location");

//   const [isLoginOpen, setIsLoginOpen] = useState(false);
//   const [isSignupOpen, setIsSignupOpen] = useState(false);
//   const [phone, setPhone] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState(""); // OTP input కోసం state

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
//     }
//   };

//   const closeLogin = () => {
//     setIsLoginOpen(false);
//     setOtpSent(false);
//     setPhone("");
//     setOtp("");
//   };

//   const closeSignup = () => {
//     setIsSignupOpen(false);
//     setPhone("");
//   };

//   const closeMobileMenu = () => setMobileMenuOpen(false);

//   // Send OTP to backend
//   const sendOTP = async () => {
//     if (phone.length !== 10) {
//       alert("Please enter a valid 10-digit mobile number");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/auth/send-otp", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ phone }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Failed to send OTP");
//       }

//       alert("OTP sent to your mobile number!");
//       setOtpSent(true);
//     } catch (err) {
//       alert(err.message || "Something went wrong. Please try again.");
//     }
//   };

//   // Verify OTP and login
//   const verifyOTP = async () => {
//     if (otp.length !== 6) {
//       alert("Please enter 6-digit OTP");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ phone, otp }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Invalid or expired OTP");
//       }

//       // Login success
//       localStorage.setItem("token", data.token);
//       alert("Login Successful!");

//       closeLogin();
//       window.location.reload(); // page refresh to update login state
//     } catch (err) {
//       alert(err.message || "Verification failed. Please try again.");
//     }
//   };

//   return (
//     <header className="bg-white shadow-md sticky top-0 z-50">
//       {/* Top Announcement Bar */}
//       <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 px-3 sm:px-4 md:px-6">
//         <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm gap-2 sm:gap-0">
//           <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center sm:justify-start">
//             <div className="flex items-center gap-1.5">
//               <Truck className="w-4 h-4" />
//               <span>Free Shipping ₹999+</span>
//             </div>
//             <div className="flex items-center gap-1.5">
//               <Shield className="w-4 h-4" />
//               <span>1 Year Warranty</span>
//             </div>
//           </div>
//           <div className="flex items-center gap-4 sm:gap-6">
//             <div className="hidden sm:flex items-center gap-1.5">
//               <Clock className="w-4 h-4" />
//               <span>24/7 Support</span>
//             </div>
//             <button className="flex items-center gap-1.5 hover:text-yellow-200 transition">
//               <Bell className="w-4 h-4" />
//               <span>Track Order</span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Main Header */}
//       <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
//         <div className="flex items-center justify-between gap-4">
//           {/* Logo */}
//           <Link to="/" className="flex-shrink-0">
//             <img
//               src={logo}
//               alt="Smart Hub Logo"
//               className="h-12 sm:h-14 md:h-16 w-auto object-contain hover:scale-105 transition-transform duration-300"
//             />
//           </Link>

//           {/* Desktop Search */}
//           <div className="hidden md:block flex-1 max-w-2xl mx-4">
//             <form onSubmit={handleSearch} className="relative group">
//               <input
//                 type="text"
//                 placeholder="Search smartphones, laptops, gadgets..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full py-3 pl-12 pr-32 rounded-xl bg-gray-100 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:bg-white transition-all text-base border-2 border-transparent hover:border-blue-200 shadow-inner"
//               />
//               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-600 w-6 h-6" />
//               <button
//                 type="submit"
//                 className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md"
//               >
//                 Search
//               </button>
//             </form>
//           </div>

//           {/* Desktop Right Actions */}
//           <div className="hidden md:flex items-center gap-5 lg:gap-8">
//             {/* Location */}
//             <button
//               onClick={() => setLocationModalOpen(true)}
//               className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition group"
//             >
//               <MapPin className="w-6 h-6 sm:w-7 sm:h-7 mb-0.5 group-hover:scale-110 transition-transform" />
//               <span className="text-xs font-medium truncate max-w-[90px] lg:max-w-[110px] text-center">
//                 {selectedLocation}
//               </span>
//             </button>

//             {/* Account Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
//                 className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition group"
//               >
//                 <User className="w-6 h-6 sm:w-7 sm:h-7 mb-0.5 group-hover:scale-110 transition-transform" />
//                 <div className="flex items-center gap-1">
//                   <span className="text-xs sm:text-sm font-medium">Account</span>
//                   <ChevronDown className={`w-4 h-4 transition-transform ${accountDropdownOpen ? "rotate-180" : ""}`} />
//                 </div>
//               </button>

//               {accountDropdownOpen && (
//                 <div className="absolute right-0 mt-3 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
//                   <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-5">
//                     <p className="text-gray-700 text-base mb-3">Welcome to Smart Hub!</p>
//                     <div className="flex justify-between items-center">
//                       <span className="text-gray-800 font-bold">New customer?</span>
//                       <button
//                         onClick={() => {
//                           setAccountDropdownOpen(false);
//                           setIsSignupOpen(true);
//                         }}
//                         className="bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition font-bold text-sm shadow-md"
//                       >
//                         Sign Up Free
//                       </button>
//                     </div>
//                   </div>

//                   <div className="py-2">
//                     <button
//                       onClick={() => {
//                         setAccountDropdownOpen(false);
//                         setIsLoginOpen(true);
//                       }}
//                       className="w-full text-left px-6 py-4 hover:bg-gray-50 transition font-semibold text-blue-600"
//                     >
//                       Login
//                     </button>
//                     <div className="border-t border-gray-200" />

//                     {[
//                       { icon: User, label: "Profile", path: "/profile" },
//                       { icon: Package, label: "Orders", path: "/orders" },
//                       { icon: Heart, label: "Wishlist", path: "/wishlist" },
//                       { icon: Star, label: "Rewards", path: "/rewards" },
//                       { icon: Gift, label: "Gift Cards", path: "/gift-cards" },
//                     ].map((item) => (
//                       <Link
//                         key={item.label}
//                         to={item.path}
//                         onClick={() => setAccountDropdownOpen(false)}
//                         className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition group"
//                       >
//                         <div className="flex items-center gap-4">
//                           <item.icon className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition" />
//                           <span className="text-gray-800 font-semibold">{item.label}</span>
//                         </div>
//                         <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Cart */}
//             <Link to="/cart" className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition group">
//               <ShoppingCart className="w-6 h-6 sm:w-7 sm:h-7 mb-0.5 group-hover:scale-110 transition-transform" />
//               <span className="text-xs sm:text-sm font-medium">Cart</span>
//             </Link>
//           </div>

//           {/* Mobile: Profile Icon + Hamburger */}
//           <div className="md:hidden flex items-center gap-4">
//             <Link
//               to="/profile"
//               className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
//             >
//               <User className="w-6 h-6 text-gray-700" />
//             </Link>

//             <button
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
//             >
//               {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Search */}
//         <div className="md:hidden mt-3">
//           <form onSubmit={handleSearch} className="relative">
//             <input
//               type="text"
//               placeholder="Search products..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full py-3 pl-11 pr-16 rounded-xl bg-gray-100 border border-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-300 text-base"
//             />
//             <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
//             <button
//               type="submit"
//               className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
//             >
//               Go
//             </button>
//           </form>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden fixed inset-x-0 top-[130px] bg-white z-40 shadow-xl border-t border-gray-200">
//             <div className="py-4 px-2 space-y-1 max-h-[70vh] overflow-y-auto">
//               <Link to="/" onClick={closeMobileMenu} className="flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-base font-medium">
//                 <Home className="w-6 h-6 text-blue-600" /> Home
//               </Link>

//               <Link to="/cart" onClick={closeMobileMenu} className="flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-base font-medium">
//                 <ShoppingCart className="w-6 h-6 text-blue-600" /> Cart
//               </Link>

//               <Link to="/orders" onClick={closeMobileMenu} className="flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-base font-medium">
//                 <Package className="w-6 h-6 text-blue-600" /> Orders
//               </Link>

//               <Link to="/wishlist" onClick={closeMobileMenu} className="flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-base font-medium">
//                 <Heart className="w-6 h-6 text-blue-600" /> Wishlist
//               </Link>

//               <Link to="/rewards" onClick={closeMobileMenu} className="flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-base font-medium">
//                 <Star className="w-6 h-6 text-yellow-500" /> Rewards
//               </Link>

//               <Link to="/gift-cards" onClick={closeMobileMenu} className="flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-base font-medium">
//                 <Gift className="w-6 h-6 text-purple-600" /> Gift Cards
//               </Link>

//               <div className="border-t border-gray-200 my-2" />

//               <button
//                 onClick={() => {
//                   closeMobileMenu();
//                   setIsLoginOpen(true);
//                 }}
//                 className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-left text-base font-medium"
//               >
//                 <User className="w-6 h-6 text-blue-600" /> Login / Sign Up
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Location Modal */}
//       {locationModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4" onClick={() => setLocationModalOpen(false)}>
//           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
//               <h3 className="text-lg font-bold text-gray-900">Choose your delivery location</h3>
//               <button onClick={() => setLocationModalOpen(false)}>
//                 <X className="w-6 h-6" />
//               </button>
//             </div>
//             <div className="p-6 space-y-6">
//               <div className="flex items-center gap-3">
//                 <input
//                   type="text"
//                   placeholder="Enter Pincode"
//                   maxLength={6}
//                   className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-lg font-medium"
//                 />
//                 <button className="px-6 py-3 bg-purple-100 text-purple-700 font-bold rounded-lg hover:bg-purple-200 transition">
//                   Apply
//                 </button>
//               </div>
//               <button className="w-full flex items-center justify-center gap-3 py-4 border-2 border-dashed border-gray-300 rounded-xl text-blue-600 font-semibold hover:border-blue-400 hover:bg-blue-50 transition">
//                 <MapPin className="w-5 h-5" /> Use my current location
//               </button>
//               <div className="text-center">
//                 <p className="text-sm text-gray-600 mb-3">To view saved addresses, sign in</p>
//                 <button
//                   onClick={() => {
//                     setLocationModalOpen(false);
//                     setIsLoginOpen(true);
//                   }}
//                   className="block w-full py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition text-lg"
//                 >
//                   LOGIN
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Login Modal */}
//       {isLoginOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" onClick={closeLogin}>
//           <div className="max-w-md w-full" onClick={(e) => e.stopPropagation()}>
//             <div className="bg-blue-600 px-8 pt-12 pb-16 text-white rounded-t-2xl shadow-2xl relative">
//               <button onClick={closeLogin} className="absolute top-4 right-4 text-white hover:text-gray-200">
//                 <X className="w-6 h-6" />
//               </button>
//               <h2 className="text-2xl font-bold">Login</h2>
//               <p className="mt-2 text-blue-100 text-sm">Get access to your Orders, Wishlist and Recommendations</p>
//             </div>

//             <div className="bg-white rounded-2xl shadow-2xl px-8 pb-10 -mt-12 relative z-10">
//               <div className="pt-8">
//                 {!otpSent ? (
//                   <>
//                     <input
//                       type="tel"
//                       placeholder="Enter your phone number"
//                       value={phone}
//                       onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
//                       maxLength={10}
//                       className="w-full px-4 py-4 border-b-2 border-gray-300 focus:border-blue-600 outline-none text-lg font-medium mb-6"
//                     />
//                     <p className="text-xs text-gray-500 mb-8">
//                       By continuing, you agree to Smart Hub's{" "}
//                       <span className="text-blue-600 cursor-pointer">Terms of Use</span> and{" "}
//                       <span className="text-blue-600 cursor-pointer">Privacy Policy</span>.
//                     </p>
//                     <button
//                       onClick={sendOTP}
//                       disabled={phone.length !== 10}
//                       className={`w-full py-4 rounded-lg font-bold text-white transition ${
//                         phone.length === 10 ? "bg-orange-500 hover:bg-orange-600" : "bg-gray-300 cursor-not-allowed"
//                       }`}
//                     >
//                       Request OTP
//                     </button>
//                     <div className="mt-8 text-center">
//                       <span className="text-sm text-gray-600">New to Smart Hub? </span>
//                       <button
//                         onClick={() => {
//                           setIsLoginOpen(false);
//                           setIsSignupOpen(true);
//                         }}
//                         className="text-blue-600 font-semibold hover:underline"
//                       >
//                         Create Account
//                       </button>
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <h3 className="text-lg font-semibold mb-4 text-center">Enter OTP sent to +91 {phone}</h3>
//                     <input
//                       type="text"
//                       placeholder="______"
//                       maxLength={6}
//                       value={otp}
//                       onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
//                       style={{ letterSpacing: "1rem" }}
//                       className="w-full px-4 py-4 border-b-2 border-gray-300 focus:border-blue-600 outline-none text-2xl text-center mb-6 tracking-[1rem]"
//                     />
//                     <button
//                       onClick={() => verifyOTP(otp)}
//                       disabled={otp.length !== 6}
//                       className={`w-full py-4 rounded-lg font-bold text-white transition ${
//                         otp.length === 6 ? "bg-green-600 hover:bg-green-700" : "bg-gray-300 cursor-not-allowed"
//                       }`}
//                     >
//                       Verify & Login
//                     </button>
//                     <p className="text-center text-sm text-gray-600 mt-4">
//                       Didn't receive OTP?{" "}
//                       <button onClick={sendOTP} className="text-blue-600 underline hover:text-blue-800">
//                         Resend
//                       </button>
//                     </p>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Signup Modal */}
//       {isSignupOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" onClick={closeSignup}>
//           <div className="max-w-md w-full" onClick={(e) => e.stopPropagation()}>
//             <div className="bg-blue-600 px-8 pt-12 pb-16 text-white rounded-t-2xl shadow-2xl relative">
//               <button onClick={closeSignup} className="absolute top-4 right-4 text-white hover:text-gray-200">
//                 <X className="w-6 h-6" />
//               </button>
//               <h2 className="text-2xl font-bold">Looks like you're new here!</h2>
//               <p className="mt-2 text-blue-100 text-sm">Sign up with your mobile number to get started</p>
//             </div>

//             <div className="bg-white rounded-2xl shadow-2xl px-8 pb-10 -mt-12 relative z-10">
//               <div className="pt-8">
//                 <input
//                   type="tel"
//                   placeholder="Enter your phone number"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
//                   maxLength={10}
//                   className="w-full px-4 py-4 border-b-2 border-gray-300 focus:border-blue-600 outline-none text-lg font-medium mb-8"
//                 />
//                 <p className="text-xs text-gray-500 mb-6">
//                   By continuing, you agree to Smart Hub's{" "}
//                   <span className="text-blue-600 cursor-pointer">Terms of Use</span> and{" "}
//                   <span className="text-blue-600 cursor-pointer">Privacy Policy</span>.
//                 </p>
//                 <button
//                   onClick={sendOTP}
//                   disabled={phone.length !== 10}
//                   className={`w-full py-4 rounded-lg font-bold text-white transition ${
//                     phone.length === 10 ? "bg-orange-500 hover:bg-orange-600" : "bg-gray-300 cursor-not-allowed"
//                   }`}
//                 >
//                   Continue
//                 </button>
//                 <div className="mt-8 text-center">
//                   <span className="text-sm text-gray-600">Existing User? </span>
//                   <button
//                     onClick={() => {
//                       setIsSignupOpen(false);
//                       setIsLoginOpen(true);
//                     }}
//                     className="text-blue-600 font-semibold hover:underline"
//                   >
//                     Log in
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }
// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  ShoppingCart,
  User,
  ChevronDown,
  Menu,
  Package,
  Heart,
  Star,
  Gift,
  Truck,
  Shield,
  Clock,
  Bell,
  Home,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo1.png";

// Login Modal
const LoginModal = ({
  phone,
  setPhone,
  otp,
  setOtp,
  otpSent,
  setOtpSent,
  closeLogin,
  verifyOTP,
  sendOTP,
  name,
  setName,
}) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-80">
        <h2 className="text-xl font-bold mb-4">Login / Sign Up</h2>
        {!otpSent && (
          <>
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-2 rounded mb-3"
            />
            <input
              type="text"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border p-2 rounded mb-3"
            />
            <button
              onClick={sendOTP}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Send OTP
            </button>
          </>
        )}
        {otpSent && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border p-2 rounded mb-3"
            />
            <button
              onClick={verifyOTP}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              Verify OTP
            </button>
          </>
        )}
        <button
          onClick={closeLogin}
          className="mt-3 w-full py-2 text-gray-700 hover:bg-gray-100 rounded transition"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

// Signup Modal is same as Login
const SignupModal = LoginModal;

export default function Header() {
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Select Location");

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(
        searchQuery.trim()
      )}`;
    }
  };

  const closeLogin = () => {
    setIsLoginOpen(false);
    setOtpSent(false);
    setPhone("");
    setOtp("");
    setName("");
  };

  const closeSignup = () => {
    setIsSignupOpen(false);
    setPhone("");
    setName("");
    setOtpSent(false);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Send OTP
  const sendOTP = async () => {
    if (phone.length !== 10 || name.trim() === "") {
      alert("Enter valid name and 10-digit phone number");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send OTP");

      alert("OTP sent!");
      setOtpSent(true);
    } catch (err) {
      alert(err.message || "Something went wrong!");
    }
  };

  // Verify OTP
  const verifyOTP = async () => {
    if (otp.length !== 6) {
      alert("Enter 6-digit OTP");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid OTP");

      // Save token and user info
      localStorage.setItem("token", data.token);
      const loggedInUser = {
        name: name || data.user.name,
        phone: data.user.phone,
      };
      localStorage.setItem("user", JSON.stringify(loggedInUser));
      setUser(loggedInUser); // <-- Immediately update header with entered name

      alert("Login/Signup successful!");
      closeLogin();
      closeSignup();
    } catch (err) {
      alert(err.message || "Verification failed");
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 px-3 sm:px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm gap-2 sm:gap-0">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center sm:justify-start">
            <div className="flex items-center gap-1.5">
              <Truck className="w-4 h-4" />
              <span>Free Shipping ₹999+</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4" />
              <span>1 Year Warranty</span>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden sm:flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>24/7 Support</span>
            </div>
            <button className="flex items-center gap-1.5 hover:text-yellow-200 transition">
              <Bell className="w-4 h-4" />
              <span>Track Order</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex-shrink-0">
            <img
              src={logo}
              alt="Smart Hub Logo"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:block flex-1 max-w-2xl mx-4">
            <form onSubmit={handleSearch} className="relative group">
              <input
                type="text"
                placeholder="Search smartphones, laptops, gadgets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-3 pl-12 pr-32 rounded-xl bg-gray-100 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:bg-white transition-all text-base border-2 border-transparent hover:border-blue-200 shadow-inner"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-600 w-6 h-6" />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md"
              >
                Search
              </button>
            </form>
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            {/* Location */}
            <button
              onClick={() => setLocationModalOpen(true)}
              className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition group"
            >
              <MapPin className="w-6 h-6 sm:w-7 sm:h-7 mb-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium truncate max-w-[90px] lg:max-w-[110px] text-center">
                {selectedLocation}
              </span>
            </button>

            {/* Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition group"
              >
                <User className="w-6 h-6 sm:w-7 sm:h-7 mb-0.5 group-hover:scale-110 transition-transform" />
                <div className="flex items-center gap-1">
                  <span className="text-xs sm:text-sm font-medium">
                    {user ? user.name : "Account"}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      accountDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              {accountDropdownOpen && (
                <div className="absolute right-0 mt-3 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-5">
                    <p className="text-gray-700 text-base mb-3">
                      Welcome to Smart Hub{user ? `, ${user.name}` : ""}!
                    </p>
                    {!user && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-800 font-bold">
                          New customer?
                        </span>
                        <button
                          onClick={() => {
                            setAccountDropdownOpen(false);
                            setIsSignupOpen(true);
                          }}
                          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition font-bold text-sm shadow-md"
                        >
                          Sign Up Free
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    {user ? (
                      <>
                        {[{ icon: User, label: "Profile", path: "/profile" },
                          { icon: Package, label: "Orders", path: "/orders" },
                          { icon: Heart, label: "Wishlist", path: "/wishlist" },
                          { icon: Star, label: "Rewards", path: "/rewards" },
                          { icon: Gift, label: "Gift Cards", path: "/gift-cards" }
                        ].map((item) => (
                          <Link
                            key={item.label}
                            to={item.path}
                            onClick={() => setAccountDropdownOpen(false)}
                            className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition group"
                          >
                            <div className="flex items-center gap-4">
                              <item.icon className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition" />
                              <span className="text-gray-800 font-semibold">{item.label}</span>
                            </div>
                            <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
                          </Link>
                        ))}

                        <button
                          onClick={() => {
                            localStorage.removeItem("token");
                            localStorage.removeItem("user");
                            setUser(null);
                            setAccountDropdownOpen(false);
                          }}
                          className="w-full text-left px-6 py-4 hover:bg-gray-50 transition font-semibold text-red-600"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          setAccountDropdownOpen(false);
                          setIsLoginOpen(true);
                        }}
                        className="w-full text-left px-6 py-4 hover:bg-gray-50 transition font-semibold text-blue-600"
                      >
                        Login
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link
              to="/cart"
              className="flex flex-col items-center text-gray-700 hover:text-blue-600 transition group"
            >
              <ShoppingCart className="w-6 h-6 sm:w-7 sm:h-7 mb-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs sm:text-sm font-medium">Cart</span>
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/profile" className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition">
              <User className="w-6 h-6 text-gray-700" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-3 pl-11 pr-16 rounded-xl bg-gray-100 border border-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-300 text-base"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
            >
              Go
            </button>
          </form>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-x-0 top-[130px] bg-white z-40 shadow-xl border-t border-gray-200">
            <div className="py-4 px-2 space-y-1 max-h-[70vh] overflow-y-auto">
              <Link to="/" onClick={closeMobileMenu} className="flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-base font-medium">
                <Home className="w-6 h-6 text-blue-600" /> Home
              </Link>
              {!user && (
                <button
                  onClick={() => {
                    closeMobileMenu();
                    setIsLoginOpen(true);
                  }}
                  className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-blue-50 rounded-xl text-left text-base font-medium"
                >
                  <User className="w-6 h-6 text-blue-600" /> Login / Sign Up
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Login & Signup Modals */}
      {isLoginOpen && (
        <LoginModal
          phone={phone}
          setPhone={setPhone}
          otp={otp}
          setOtp={setOtp}
          otpSent={otpSent}
          setOtpSent={setOtpSent}
          closeLogin={closeLogin}
          verifyOTP={verifyOTP}
          sendOTP={sendOTP}
          name={name}
          setName={setName}
        />
      )}
      {isSignupOpen && (
        <SignupModal
          phone={phone}
          setPhone={setPhone}
          otp={otp}
          setOtp={setOtp}
          otpSent={otpSent}
          setOtpSent={setOtpSent}
          closeSignup={closeSignup}
          verifyOTP={verifyOTP}
          sendOTP={sendOTP}
          name={name}
          setName={setName}
        />
      )}
    </header>
  );
}
