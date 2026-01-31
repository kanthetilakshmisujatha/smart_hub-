// src/components/ProductCard.jsx

import React from "react";
import { Heart, ShoppingCart } from "lucide-react";

// Sample data for testing (you can remove this later when using real data)
const sampleProducts = [

  {

    id: 1,

    name: "Apple iPhone 16 (Black, 128 GB)",

    price: "₹69,900",

    originalPrice: "₹1,30,300",

    discount: "46% off",

    rating: 4.6,

    reviews: 1098070,

    badge: "Bestseller",

    image: "https://www.att.com/scmsassets/global/devices/phones/apple/apple-iphone-16/gallery/black-1.jpg",

    inStock: true,

  },



  {

    id: 2,

    name: "Samsung Galaxy S24 Ultra (Titanium Gray, 256 GB)",

    price: "₹1,24,999",

    originalPrice: "₹1,34,999",

    discount: "7% off",

    rating: 4.8,

    reviews: 8900,

    badge: "Top Rated",

    image: "https://cdn.cs.1worldsync.com/1b/70/1b702686-bd2c-4ecd-9f7b-19daf914c6c1.jpg",

    inStock: true,

  },



  {

    id: 3,

    name: "OnePlus 12 (Flowy Emerald, 256 GB)",

    price: "₹69,999",

    originalPrice: "₹74,999",

    discount: "7% off",

    rating: 4.6,

    reviews: 15200,

    badge: "Hot Deal",

    image: "https://www.digitaltrends.com/tachyon/2024/01/oneplus-12-flowy-emerald-held-in-hand-arch.jpg?resize=1200%2C720",

    inStock: true,

  },



  {

    id: 4,

    name: "Google Pixel 8 Pro (Bay Blue, 128 GB)",

    price: "₹1,06,999",

    originalPrice: "₹1,16,999",

    discount: "9% off",

    rating: 4.5,

    reviews: 6700,

    image: "https://www.att.com/scmsassets/global/devices/phones/google/google-pixel-8-pro/gallery/bay-1.jpg",

    inStock: false,

  }

];

// Main ProductCard Component
function SingleProductCard({ product }) {
  const {
    name = "Unnamed Product",
    price = "Price not available",
    originalPrice,
    discount,
    rating = 4.5,
    reviews = 0,
    badge,
    image,
    inStock = true,
  } = product;

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group max-w-sm mx-auto">
      <div className="relative">
        <img
          src={image || "https://via.placeholder.com/300x400?text=No+Image"}
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {badge && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
            {badge}
          </span>
        )}
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition shadow">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 hover:fill-red-500 transition" />
        </button>
        {!inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white text-xl font-bold">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-3">
          {name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-yellow-400 text-lg">
            {"★".repeat(Math.floor(rating))}
            {"☆".repeat(5 - Math.floor(rating))}
          </div>
          <span className="text-sm text-gray-600">({reviews.toLocaleString()})</span>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl font-bold text-gray-900">{price}</span>
          {originalPrice && (
            <>
              <span className="text-lg text-gray-500 line-through">{originalPrice}</span>
              {discount && <span className="text-sm font-bold text-green-600">{discount}</span>}
            </>
          )}
        </div>

        <button
          disabled={!inStock}
          className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-md ${
            inStock
              ? "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          {inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

// Main Export: ProductCard with sample data (for testing/demo)
export default function ProductCard() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Product Card Demo (Sample Data)
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {sampleProducts.map((product) => (
          <SingleProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

// Optional: Export the single card for reuse elsewhere
export { SingleProductCard };