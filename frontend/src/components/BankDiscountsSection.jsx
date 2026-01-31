import React, { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
  Tag,
  CreditCard,
} from 'lucide-react';

export default function BankDiscountsSection() {
  const scrollRef = useRef(null);
  const [wishlist, setWishlist] = useState(Array(5).fill(false));

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -400 : 400,
      behavior: 'smooth',
    });
  };

  const toggleWishlist = (i) => {
    setWishlist((prev) => {
      const copy = [...prev];
      copy[i] = !copy[i];
      return copy;
    });
  };

  const products = [
    {
      id: 1,
      name: 'BPL CineCoustic Compact Soundbar 35W with Wireless Subwoofer',
      price: '₹1,999',
      originalPrice: '₹3,999',
      discount: '50% OFF',
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=900',
      rating: 4.2,
      reviews: '120',
      bankOffer: 'Extra 10% off with ICICI',
    },
    {
      id: 2,
      name: 'boAt Aavante Bar A1040 with 50W RMS Signature Sound',
      price: '₹4,099',
      originalPrice: '₹9,900',
      discount: '59% OFF',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900',
      rating: 4.3,
      reviews: '89',
      bankOffer: 'Extra 5% off with HDFC',
    },
    {
      id: 3,
      name: 'Zebronics Juke Bar 3920 with 130W, 2.1 Channel',
      price: '₹4,999',
      originalPrice: '₹12,999',
      discount: '62% OFF',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900',
      rating: 4.1,
      reviews: '56',
      bankOffer: 'Extra ₹500 off with SBI',
    },
    {
      id: 4,
      name: 'boAt PartyPal 195 with RGB Lights & Portable Design',
      price: '₹6,499',
      originalPrice: '₹17,990',
      discount: '64% OFF',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900',
      rating: 4.4,
      reviews: '143',
      bankOffer: 'Extra 7% off with Axis',
    },
    {
      id: 5,
      name: 'Sony HT-S20R 400W 5.1ch Dolby Digital Soundbar',
      price: '₹18,999',
      originalPrice: '₹29,999',
      discount: '37% OFF',
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=900',
      rating: 4.5,
      reviews: '210',
      bankOffer: 'Extra ₹2000 off with Kotak',
    },
  ];

  const renderStars = (rating) => (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < Math.round(rating)
              ? 'text-yellow-500 fill-yellow-500'
              : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );

  return (
    <section className="w-full bg-white py-16 md:py-20">
      {/* TITLE */}
      <div className="text-center mb-12 px-4">
        <div className="inline-flex items-center gap-2 px-5 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-4">
          <Tag className="w-4 h-4" />
          ADDITIONAL BANK DISCOUNTS
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
          Home Audio Deals
        </h2>

        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Extra savings when paying with your bank card
        </p>
      </div>

      {/* CAROUSEL */}
      <div className="relative">
        {/* Navigation Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-20
                     bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-md
                     hover:bg-white hover:shadow-lg transition-all duration-200"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>

        <button
          onClick={() => scroll('right')}
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-20
                     bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-md
                     hover:bg-white hover:shadow-lg transition-all duration-200"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>

        {/* Products */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide px-6 md:px-12 lg:px-20"
        >
          {products.map((p, i) => (
            <div
              key={p.id}
              className="flex-shrink-0 w-[85vw] sm:w-[360px] md:w-[380px]
                         bg-white rounded-xl border border-gray-200
                         hover:border-gray-300 hover:shadow-xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-60 overflow-hidden rounded-t-xl">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* Discount Badge */}
                <span className="absolute top-3 left-3 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-md shadow-sm">
                  {p.discount}
                </span>

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(i)}
                  className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm p-2.5 rounded-full shadow-md hover:bg-white transition"
                  aria-label="Add to wishlist"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      wishlist[i]
                        ? 'fill-red-500 text-red-500'
                        : 'text-gray-600'
                    } transition-colors`}
                  />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Bank Offer */}
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-md text-sm font-medium mb-3">
                  <CreditCard className="w-4 h-4" />
                  {p.bankOffer}
                </div>

                {/* Product Name */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {p.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  {renderStars(p.rating)}
                  <span className="text-sm text-gray-500">
                    ({p.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold text-gray-900">
                    {p.price}
                  </span>
                  <span className="text-base text-gray-500 line-through">
                    {p.originalPrice}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hide Scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>
    </section>
  );
}