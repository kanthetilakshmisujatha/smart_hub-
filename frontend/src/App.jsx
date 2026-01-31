// // src/App.jsx
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Header from "./components/Header";
// import CategoryNav from "./components/CategoryNav";

// import HeroCarousel from "./components/HeroCarousel";
// import BestDealsSection from "./components/BestDealsSection";
// import DiscountBanners from "./components/DiscountBanners";
// import BankDiscountsSection from "./components/BankDiscountsSection";
// import LaptopsDealsSection from "./components/LaptopsDealsSection";
// import AppleWatchesSection from "./components/AppleWatchesSection";
// import Footer from "./components/Footer";
// import AllMobiles from "./pages/mobiles/AllMobiles";
// import AllLaptops from "./pages/laptops/AllLaptops";
// import AllTablets from "./pages/Tablet/AllTablets";
// import AllGadgets from "./pages/gadgets/AllGadgets";
// import AllAccessories from "./pages/Accessories/AllAccessories";

// import Orders from "./pages/header/Orders";
// import Wishlist from "./pages/header/Wishlist";
// import Rewards from "./pages/header/Rewards";
// import GiftCards from "./pages/header/GiftCards";
// import ProductCard from "./pages/header/ProductCard";
// import Profile from "./pages/header/Profile";



// function App() {
//   const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-50">
//         <Header 
//           accountDropdownOpen={accountDropdownOpen}
//           setAccountDropdownOpen={setAccountDropdownOpen}
//         />
        
//         <CategoryNav />

//         {/* All page content goes here */}
//         <main>
//           <Routes>
//             {/* Home Page - ముఖ్య పేజీ (HeroCarousel + Deals) */}
//             <Route path="/" element={
//               <>
//                 <HeroCarousel />
//                 <BestDealsSection />
//                 <DiscountBanners />
//                 <BankDiscountsSection />
//                 <LaptopsDealsSection />
//                 <AppleWatchesSection />
//               </>
//             } />

//             {/* All Mobiles Page */}
//             <Route path="/Allmobiles" element={<AllMobiles />} />
        
        
//             <Route path="/Alllaptops" element={<AllLaptops />} />
//                 <Route path="/Alltablets" element={<AllTablets />} />
//                    <Route path="/Allgadgets" element={<AllGadgets/>} />
//                      <Route path="/Allaccessories" element={<AllAccessories/>} />

//         <Route path="/orders" element={<Orders/>} />
//             <Route path="/wishlist" element={<Wishlist/>} />
//               <Route path="/rewards" element={<Rewards/>} />
//                  <Route path="/gift-cards" element={<GiftCards/>} />
//                   <Route path="/cart" element={<ProductCard/>} />
//                    <Route path="/profile" element={<Profile/>} />
          

//             {/* Future pages */}
//             {/* <Route path="/tablets" element={<TabletsPage />} /> */}
//             {/* <Route path="/gadgets" element={<GadgetsPage />} /> */}
//           </Routes>
//         </main>

//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;

// src/App.jsx
// src/App.jsx
// src/App.jsx

import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// User Components
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import Footer from "./components/Footer";

// Home Sections
import HeroCarousel from "./components/HeroCarousel";
import BestDealsSection from "./components/BestDealsSection";
import DiscountBanners from "./components/DiscountBanners";
import BankDiscountsSection from "./components/BankDiscountsSection";
import LaptopsDealsSection from "./components/LaptopsDealsSection";
import AppleWatchesSection from "./components/AppleWatchesSection";

// Category Pages
import AllMobiles from "./pages/mobiles/AllMobiles";
import AllLaptops from "./pages/laptops/AllLaptops";
import AllTablets from "./pages/Tablet/AllTablets";
import AllGadgets from "./pages/gadgets/AllGadgets";
import AllAccessories from "./pages/Accessories/AllAccessories";

// User Account Pages
import Orders from "./pages/header/Orders";
import Wishlist from "./pages/header/Wishlist";
import Rewards from "./pages/header/Rewards";
import GiftCards from "./pages/header/GiftCards";
import ProductCard from "./pages/header/ProductCard";
import Profile from "./pages/header/Profile";

// Admin Panel
import AdminLayout from "./admin/layout/AdminLayout";
import Overview from "./pages/admin/Overview";
import Products from "./pages/admin/Products";
import AddProduct from "./pages/admin/AddProduct";
import AdminOrders from "./pages/admin/Orders";

// Context
import { OrdersProvider } from "./context/OrdersContext";
import Settings from "./pages/admin/Settings";
import Analytics from "./pages/admin/Analytics";
import Customers from "./pages/admin/Customers.jsx";

// Layouts
const UserLayout = ({ children }) => (
  <>
    <Header />
    <CategoryNav />
    <main className="flex-1 bg-gray-50">{children}</main>
    <Footer />
  </>
);

const AdminWrapper = ({ children }) => <AdminLayout>{children}</AdminLayout>;

// 404 Pages
const NotFound = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50 text-center px-6">
    <div>
      <h1 className="text-9xl font-bold text-gray-200">404</h1>
      <h2 className="text-4xl font-bold text-gray-800 mt-6">Page Not Found</h2>
      <p className="text-xl text-gray-600 mt-4 mb-10">The page you're looking for doesn't exist.</p>
      <a href="/" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-xl text-xl">
        Back to Home
      </a>
    </div>
  </div>
);

const AdminNotFound = () => (
  <AdminWrapper>
    <div className="flex items-center justify-center min-h-screen bg-gray-100 text-center">
      <div>
        <h1 className="text-8xl font-bold text-gray-300">404</h1>
        <h2 className="text-3xl font-bold text-gray-800 mt-6">Admin Page Not Found</h2>
        <a href="/admin" className="mt-10 inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-xl">
          Back to Dashboard
        </a>
      </div>
    </div>
  </AdminWrapper>
);

// Main App
const AppContent = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header & Nav - Only User Pages */}
      {/* {!isAdmin && (
        <>
          <Header />
          <CategoryNav />
        </>
      )} */}

      <main className="flex-1">
        <Routes>
          {/* User Home */}
          <Route
            path="/"
            element={
              <UserLayout>
                <>
                  <HeroCarousel />
                  <BestDealsSection />
                  <DiscountBanners />
                  <BankDiscountsSection />
                  <LaptopsDealsSection />
                  <AppleWatchesSection />
                </>
              </UserLayout>
            }
          />

          {/* Category Pages */}
          <Route path="/mobiles" element={<UserLayout><AllMobiles /></UserLayout>} />
          <Route path="/laptops" element={<UserLayout><AllLaptops /></UserLayout>} />
          <Route path="/tablets" element={<UserLayout><AllTablets /></UserLayout>} />
          <Route path="/gadgets" element={<UserLayout><AllGadgets /></UserLayout>} />
          <Route path="/accessories" element={<UserLayout><AllAccessories /></UserLayout>} />

          {/* User Account */}
          <Route path="/orders" element={<UserLayout><Orders /></UserLayout>} />
          <Route path="/wishlist" element={<UserLayout><Wishlist /></UserLayout>} />
          <Route path="/rewards" element={<UserLayout><Rewards /></UserLayout>} />
          <Route path="/gift-cards" element={<UserLayout><GiftCards /></UserLayout>} />
          <Route path="/cart" element={<UserLayout><ProductCard /></UserLayout>} />
          <Route path="/profile" element={<UserLayout><Profile /></UserLayout>} />

          {/* Admin Panel */}
          
          {/* ============== ADMIN PANEL - NESTED ROUTING ============== */}
<Route path="/admin" element={<AdminLayout />}>
  <Route index element={<Overview />} />                    {/* /admin */}
  <Route path="products" element={<Products />} />          {/* /admin/products */}
  <Route path="add-product" element={<AddProduct />} />     {/* /admin/add-product */}
  <Route path="orders" element={<AdminOrders />} />
  <Route path="settings" element={<Settings />} />       {/* /admin/settings */}
  <Route path="analytics" element={<Analytics/>} />         {/* /admin/orders */}
  <Route path="customers" element={<Customers />} />       {/* /admin/customers */}
  {/* Future pages */}
  {/* <Route path="analytics" element={<Analytics />} /> */}
  <Route path="*" element={<AdminNotFound />} />            {/* Admin 404 - Only this needed! */}
</Route>

          {/* Admin 404 */}
          <Route path="/admin/*" element={<AdminNotFound />} />

          {/* User 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer - Only User Pages */}
      {!isAdmin && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <OrdersProvider>
        <AppContent />
      </OrdersProvider>
    </Router>
  );
}