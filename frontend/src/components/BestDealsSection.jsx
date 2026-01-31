import React, { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Zap,
  Heart,
} from "lucide-react";

const deals = [
  {
    name: "Motorola G57 Power",
    price: "₹13,999",
    originalPrice: "₹18,999",
    discount: "26% OFF",
    img: "https://www.techadvisor.com/wp-content/uploads/2025/11/Moto-G57-Power-3.jpeg?quality=50&strip=all",
    rating: 4.4,
    reviews: "2.1k",
    color: "from-blue-500 to-blue-700",
    features: ["7000mAh Battery", "50MP Camera", "33W Fast Charging"],
    emi: "EMI from ₹699/month",
  },
  {
    name: "Vivo T4x 5G",
    price: "₹14,999",
    originalPrice: "₹19,999",
    discount: "25% OFF",
    img: "https://images.hindustantimes.com/tech/img/2025/03/05/1600x900/Vivo_T4x_5G_1741163507645_1741163507817.jpg",
    rating: 4.3,
    reviews: "1.8k",
    color: "from-purple-500 to-purple-700",
    features: ["6500mAh Battery", "Dimensity 6100+", "44W FlashCharge"],
    emi: "EMI from ₹749/month",
  },
  {
    name: "Poco C75 5G",
    price: "₹7,999",
    originalPrice: "₹12,999",
    discount: "38% OFF",
    img: "https://i.ebayimg.com/images/g/PToAAOSwCuhnTiNP/s-l1200.jpg",
    rating: 4.2,
    reviews: "3.2k",
    color: "from-yellow-500 to-orange-500",
    features: ["Helio G85", "50MP Camera", "5000mAh Battery"],
    emi: "EMI from ₹399/month",
  },
  {
    name: "Samsung Galaxy A35 5G",
    price: "₹17,999",
    originalPrice: "₹24,999",
    discount: "28% OFF",
    img: "https://m-cdn.phonearena.com/images/reviews/258744-image/BK6A1103-Edit.webp?w=1",
    rating: 4.6,
    reviews: "5.4k",
    color: "from-green-500 to-emerald-600",
    features: ["Exynos 1380", "Super AMOLED", "IP67 Rating"],
    emi: "EMI from ₹899/month",
  },
  {
    name: "Galaxy S24 FE 5G",
    price: "₹31,999",
    originalPrice: "₹44,999",
    discount: "29% OFF",
    img: "https://preview.redd.it/galaxy-s24-fe-official-renders-v0-9gpw4ny2xthd1.jpg",
    rating: 4.7,
    reviews: "8.2k",
    color: "from-indigo-500 to-blue-600",
    features: ["Snapdragon 8 Gen 2", "120Hz Display", "Galaxy AI"],
    emi: "EMI from ₹1,599/month",
  },
];

export default function ProfessionalDealsSection() {
  const scrollRef = useRef(null);
  const [wishlist, setWishlist] = useState(Array(deals.length).fill(false));

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -420 : 420,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full py-14 bg-gradient-to-b from-gray-50 to-white">
      {/* HEADER */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3 mb-4">
          <Zap className="text-yellow-500 w-10 h-10" />
          <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">
            FLASH SALE
          </span>
        </div>
        <h2 className="text-4xl font-bold">Best Deals of the Week</h2>
        <p className="text-gray-600 mt-2">
          Premium smartphones at unbeatable prices
        </p>
      </div>

      {/* CAROUSEL */}
      <div className="relative w-full px-4">
        <button
          onClick={() => scroll("left")}
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-white p-4 rounded-full shadow-lg hover:shadow-xl transition"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={() => scroll("right")}
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-white p-4 rounded-full shadow-lg hover:shadow-xl transition"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
        >
          {deals.map((deal, i) => (
            <div key={i} className="flex-shrink-0 w-[90vw] sm:w-[420px]">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105">
                {/* IMAGE */}
                <div className={`relative h-64 bg-gradient-to-r ${deal.color}`}>
                  <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg font-bold shadow z-20">
                    {deal.discount}
                  </div>

                  <button
                    onClick={() =>
                      setWishlist((w) =>
                        w.map((x, idx) => (idx === i ? !x : x))
                      )
                    }
                    className="absolute top-4 right-4 bg-white p-3 rounded-full shadow z-20 hover:scale-110 transition"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        wishlist[i]
                          ? "fill-red-500 text-red-500"
                          : "text-gray-600"
                      } transition-colors`}
                    />
                  </button>

                  <div className="absolute inset-0 flex items-end justify-center pb-6">
                    <img
                      src={deal.img}
                      alt={deal.name}
                      className="max-h-48 object-contain drop-shadow-2xl"
                    />
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{deal.name}</h3>

                  <div className="flex items-center gap-2 mt-2">
                    <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      <Star size={14} fill="currentColor" /> {deal.rating}
                    </span>
                    <span className="text-sm text-gray-500">
                      {deal.reviews} reviews
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {deal.features.map((f, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 px-3 py-1 rounded-full text-xs font-medium text-gray-700"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5">
                    <div className="flex gap-3 items-center">
                      <span className="text-3xl font-bold text-gray-900">
                        {deal.price}
                      </span>
                      <span className="line-through text-gray-400 text-lg">
                        {deal.originalPrice}
                      </span>
                    </div>
                    <p className="text-green-600 text-sm font-medium mt-1">
                      {deal.emi}
                    </p>
                  </div>

                  {/* Removed: Delivery, Warranty, Add to Cart, Buy Now */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}