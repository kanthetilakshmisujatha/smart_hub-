import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, Star } from 'lucide-react';

export default function AppleWatchesSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const watches = [
    {
      id: 1,
      name: 'Apple Watch Series 9 GPS 41mm Midnight Aluminium Case with...',
      price: '₹38,046.00',
      originalPrice: '₹40,900.00',
      discount: '7% OFF',
      image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop',
      rating: 0,
      reviews: 0,
    },
    {
      id: 2,
      name: 'Apple Watch Series 9 GPS 45mm Midnight Aluminium Case with...',
      price: '₹19,999.00',
      originalPrice: '₹43,900.00',
      discount: '54% OFF',
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop',
      rating: 4.5,
      reviews: 48,
    },
    {
      id: 3,
      name: 'Apple Watch Series 9 GPS + Cellular 45mm Pink Aluminium...',
      price: '₹23,999.00',
      originalPrice: '₹54,900.00',
      discount: '',
      image: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=400&h=400&fit=crop',
      rating: 0,
      reviews: 0,
    },
    {
      id: 4,
      name: 'Apple Watch Series 9 GPS + Cellular 45mm Midnight...',
      price: '₹24,999.00',
      originalPrice: '₹54,900.00',
      discount: '54% OFF',
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop',
      rating: 4.5,
      reviews: 12,
    },
    {
      id: 5,
      name: 'Apple Watch Series 9 GPS 41mm Midnight Aluminium Case with...',
      price: '₹38,046.00',
      originalPrice: '₹40,900.00',
      discount: '7% OFF',
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop',
      rating: 0,
      reviews: 0,
    },
    {
      id: 6,
      name: 'Apple Watch Series 9 GPS 41mm Midnight Aluminium Case with...',
      price: '₹9,999.00',
      originalPrice: '₹41,900.00',
      discount: '76% OFF',
      image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop',
      rating: 0,
      reviews: 0,
    },
  ];

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - Math.ceil(rating);

    return (
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
        ))}
        {hasHalfStar && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 opacity-50" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
        ))}
      </div>
    );
  };

  return (
    <section className="w-full bg-white py-8">
      {/* Header */}
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Apple Watches at Never Before Prices
        </h2>
        <button className="text-blue-600 font-semibold hover:text-blue-700 transition flex items-center gap-1 text-sm md:text-base">
          View All
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl transition-all"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>

        {/* Product List */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 pb-4 px-6 md:px-12 lg:px-20 scrollbar-hide scroll-smooth snap-x snap-mandatory"
        >
          {watches.map((watch) => (
            <div
              key={watch.id}
              className="flex-shrink-0 w-72 md:w-80 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 snap-center group/card border border-gray-200"
            >
              {/* Image */}
              <div className="relative bg-gray-50 overflow-hidden rounded-t-xl h-72 flex items-center justify-center p-6">
                <img
                  src={watch.image}
                  alt={watch.name}
                  className="w-full h-full object-contain group-hover/card:scale-105 transition-transform duration-300"
                />

                {/* Wishlist */}
                <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition shadow-md">
                  <Heart className="w-5 h-5 text-gray-400 hover:text-red-500 hover:fill-red-500 transition" />
                </button>
              </div>

              {/* Details */}
              <div className="p-4">
                <h3 className="text-sm font-medium text-gray-800 mb-3 line-clamp-2 h-10">
                  {watch.name}
                </h3>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-2xl font-bold text-gray-900">{watch.price}</span>
                  {watch.discount && (
                    <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
                      {watch.discount}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-3">
                  MRP <span className="line-through">{watch.originalPrice}</span>
                </p>
                {watch.rating > 0 && (
                  <div className="flex items-center gap-2">
                    {renderStars(watch.rating)}
                    <span className="text-xs text-gray-600">({watch.reviews})</span>
                  </div>
                )}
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
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
