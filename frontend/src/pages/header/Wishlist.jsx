// // src/pages/Wishlist.jsx
// import React from "react";
// import { Heart, Package, ShoppingBag, X } from "lucide-react";


// const wishlistItems = [

//   {

//     id: 1,

//     name: "Apple iPhone 16 (Black, 128 GB)",

//     price: "₹69,900",

//     originalPrice: "₹1,30,300",

//     discount: "46% off",

//     rating: 4.6,

//     reviews: 1098070,

//     inStock: true,

//     image: "https://www.att.com/scmsassets/global/devices/phones/apple/apple-iphone-16/gallery/black-1.jpg",

//   },



//   {

//     id: 2,

//     name: "Samsung Galaxy Watch 6 Classic (43mm)",

//     price: "₹34,999",

//     originalPrice: "₹41,999",

//     discount: "17% off",

//     rating: 4.6,

//     reviews: 42870,

//     inStock: true,

//     image: "https://image-us.samsung.com/SamsungUS/home/mobile/wearables/sm-r955uzblack/SM-R955UZblack1.jpg?$product-details-jpg$",

//   },



//   {

//     id: 3,

//     name: "Sony WH-1000XM5 Wireless Headphones",

//     price: "₹29,990",

//     originalPrice: "₹34,990",

//     discount: "14% off",

//     rating: 4.7,

//     reviews: 56780,

//     inStock: false,

//     image: "https://m.media-amazon.com/images/I/71FVbY6DBGL._AC_UF894,1000_QL80_.jpg",

//   },


//   {

//     id: 4,

//     name: "OnePlus Pad (Halo Green, 128 GB)",

//     price: "₹37,999",

//     originalPrice: "₹44,999",

//     discount: "16% off",

//     rating: 4.5,

//     reviews: 24560,

//     inStock: true,

//     image: "https://thegadgetflow.com/wp-content/uploads/2023/02/OnePlus-Pad-5G-Halo-Green-Ultra-Lightweight-Tablet-06.jpg",

//   },



// ];
// export default function Wishlist() {
//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4">
//       <div className="max-w-5xl mx-auto">
//         <div className="flex items-center justify-between mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
//             <Heart className="w-9 h-9 text-red-500 fill-red-500" />
//             My Wishlist
//             <span className="text-lg font-medium text-gray-600">
//               ({wishlistItems.length} items)
//             </span>
//           </h1>
//         </div>

//         {wishlistItems.length === 0 ? (
//           <div className="text-center py-16">
//             <Heart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
//             <p className="text-gray-600 text-lg mb-2">Your wishlist is empty</p>
//             <p className="text-gray-500 mb-6">
//               Save your favorite products to buy them later!
//             </p>
//             <a
//               href="/"
//               className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
//             >
//               <ShoppingBag className="w-5 h-5" />
//               Continue Shopping
//             </a>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {wishlistItems.map((item) => (
//               <div
//                 key={item.id}
//                 className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
//               >
//                 <div className="relative">
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     className="w-full h-64 object-cover"
//                   />
//                   <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition">
//                     <X className="w-5 h-5 text-gray-700" />
//                   </button>
//                   {!item.inStock && (
//                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
//                       <span className="text-white font-bold text-lg">
//                         Out of Stock
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 <div className="p-5">
//                   <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
//                     {item.name}
//                   </h3>

//                   <div className="flex items-center gap-2 mb-3">
//                     <span className="text-2xl font-bold text-gray-900">
//                       {item.price}
//                     </span>
//                     <span className="text-sm text-gray-500 line-through">
//                       {item.originalPrice}
//                     </span>
//                     <span className="text-sm font-semibold text-green-600">
//                       {item.discount}
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-2 mb-4">
//                     <div className="flex text-yellow-400">
//                       {"★".repeat(Math.floor(item.rating))}
//                       {"☆".repeat(5 - Math.floor(item.rating))}
//                     </div>
//                     <span className="text-sm text-gray-600">
//                       ({item.reviews.toLocaleString()})
//                     </span>
//                   </div>

//                   <div className="flex gap-3">
//                     <button
//                       disabled={!item.inStock}
//                       className={`flex-1 py-3 font-semibold rounded-lg transition ${
//                         item.inStock
//                           ? "bg-blue-600 text-white hover:bg-blue-700"
//                           : "bg-gray-300 text-gray-500 cursor-not-allowed"
//                       }`}
//                     >
//                       {item.inStock ? "Add to Cart" : "Out of Stock"}
//                     </button>
//                     <button className="px-4 py-3 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition">
//                       <Heart className="w-5 h-5 fill-current" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
// src/pages/Wishlist.jsx
import React, { useState, useEffect } from "react";
import { Heart, ShoppingBag, X, ShoppingCart } from "lucide-react";
// Import your API function (same as in AllMobiles)
import { getProducts } from "../../services/api"; // ← adjust path if needed

export default function Wishlist() {
  const [wishlistIds, setWishlistIds] = useState([]);
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load wishlist IDs from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("wishlist");
    if (saved) {
      setWishlistIds(JSON.parse(saved));
    } else {
      setWishlistIds([]);
    }
  }, []);

  // Fetch full product details when wishlistIds change
  useEffect(() => {
    const fetchWishlistProducts = async () => {
      if (wishlistIds.length === 0) {
        setWishlistProducts([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        // Fetch ALL mobiles (same as product listing page)
        const allProducts = await getProducts("Mobiles");

        // Filter only the ones that are in wishlist
        const matched = allProducts.filter((product) =>
          wishlistIds.includes(product._id)
        );

        setWishlistProducts(matched);
      } catch (err) {
        console.error("Failed to load wishlist products:", err);
        setWishlistProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistProducts();
  }, [wishlistIds]);

  // Remove item from wishlist
  const removeFromWishlist = (productId) => {
    const updatedIds = wishlistIds.filter((id) => id !== productId);
    setWishlistIds(updatedIds);
    localStorage.setItem("wishlist", JSON.stringify(updatedIds));
  };

  // Optional: Add to cart logic (you can connect it to your cart state/context later)
  const addToCart = (product) => {
    alert(`Added ${product.name} to cart! (Implement real cart logic here)`);
    // Example: you can call same handleAddToCart logic or use context
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Heart className="w-9 h-9 text-red-500 fill-red-500" />
            My Wishlist
            <span className="text-lg font-medium text-gray-600">
              ({wishlistIds.length} items)
            </span>
          </h1>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">Loading your wishlist...</p>
          </div>
        ) : wishlistIds.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg mb-2">Your wishlist is empty</p>
            <p className="text-gray-500 mb-6">
              Save your favorite products to buy them later!
            </p>
            <a
              href="/mobiles" // ← change to your products page route
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              <ShoppingBag className="w-5 h-5" />
              Continue Shopping
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistProducts.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
              >
                <div className="relative">
                  <img
                    src={item.images?.[0] || item.image || "https://via.placeholder.com/400"}
                    alt={item.name}
                    className="w-full h-64 object-contain p-4 bg-gray-50"
                  />
                  <button
                    onClick={() => removeFromWishlist(item._id)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition"
                    title="Remove from Wishlist"
                  >
                    <X className="w-5 h-5 text-gray-700" />
                  </button>

                  {item.stock === 0 && (  // assuming your API has stock field; adjust if needed
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl font-bold text-gray-900">
                      ₹{item.price?.toLocaleString() || "N/A"}
                    </span>
                    {item.originalPrice && (
                      <>
                        <span className="text-sm text-gray-500 line-through">
                          ₹{item.originalPrice.toLocaleString()}
                        </span>
                        <span className="text-sm font-semibold text-green-600">
                          {Math.round(
                            ((item.originalPrice - item.price) / item.originalPrice) * 100
                          )}% off
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {"★".repeat(Math.floor(item.rating || 0))}
                      {"☆".repeat(5 - Math.floor(item.rating || 0))}
                    </div>
                    <span className="text-sm text-gray-600">
                      ({(item.reviews || 0).toLocaleString()})
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => addToCart(item)}
                      disabled={item.stock === 0}
                      className={`flex-1 py-3 font-semibold rounded-lg transition ${
                        item.stock !== 0
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      {item.stock !== 0 ? "Add to Cart" : "Out of Stock"}
                    </button>

                    <button
                      onClick={() => removeFromWishlist(item._id)}
                      className="px-4 py-3 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition"
                      title="Remove from Wishlist"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}