import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export default function LaptopsDealsSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const laptops = [
    {
      id: 1,
      name: 'HP 15s 15-fc0389AU Standard Laptop (AMD Ryzen 5)',
      price: '₹42,990',
      originalPrice: '₹62,490',
      discount: '18% OFF',
      badge: '7.5% OFF OR 6M NC-EMI on CC*',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
    },
    {
      id: 2,
      name: 'HP Victus 15 Gaming Laptop (Intel Core i5)',
      price: '₹62,990',
      originalPrice: '₹76,364',
      discount: '18% OFF',
      badge: '7.5% OFF OR 6M NC-EMI on CC*',
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600',
      cornerBadge: '13th Gen',
    },
    {
      id: 3,
      name: 'Dell Inspiron G15 Gaming Laptop',
      price: '₹80,990',
      originalPrice: '₹94,099',
      discount: '15% OFF',
      badge: '7.5% OFF OR 6M NC-EMI on CC*',
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600',
    },
    {
      id: 4,
      name: 'Asus Vivobook 16 Laptop',
      price: '₹56,990',
      originalPrice: '₹72,990',
      discount: '22% OFF',
      badge: '7.5% OFF OR 6M NC-EMI on CC*',
      image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600',
    },
    {
      id: 5,
      name: 'Asus TUF Gaming F16',
      price: '₹69,990',
      originalPrice: '₹96,990',
      discount: '28% OFF',
      badge: '7.5% OFF OR 6M NC-EMI on CC*',
      image: 'https://images.unsplash.com/photo-1625019030820-e4ed970a6c95?w=600',
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-12 md:py-16">
      {/* HEADER - Title + View All on Left Side */}
   <div className="flex items-start justify-between px-6 md:px-12 lg:px-20 mb-6">
  {/* Left side: Title + Subtitle */}
  <div>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      Windows Laptops
    </h2>
    <p className="text-lg text-gray-600 mt-1">
      Up to ₹7,500 Instant Cashback with Select Bank Cards
    </p>
  </div>

  {/* Right side: View All button */}
  <button className="text-blue-600 font-semibold hover:text-blue-700 transition flex items-center gap-1 text-sm md:text-base">
    View All
    <ChevronRight className="w-4 h-4" />
  </button>
</div>

  
      {/* CAROUSEL */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20
                     bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg
                     hover:bg-white hover:shadow-xl transition-all duration-200"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20
                     bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg
                     hover:bg-white hover:shadow-xl transition-all duration-200"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>

        {/* Products Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide px-6 md:px-12 lg:px-20"
        >
          {laptops.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[300px] md:w-[360px] bg-white rounded-2xl border border-gray-200
                         overflow-hidden hover:shadow-2xl hover:border-gray-300 transition-all duration-300"
            >
              {/* Offer Badge Strip */}
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold text-center py-2.5">
                {item.badge}
              </div>

              {/* Image Container */}
              <div className="relative h-64 bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center group">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full object-contain px-6 transition-transform duration-500 group-hover:scale-110"
                />

                {/* Corner Badge */}
                {item.cornerBadge && (
                  <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow">
                    {item.cornerBadge}
                  </div>
                )}

                {/* Wishlist Button */}
                <button
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-full shadow-md
                             hover:bg-white hover:scale-110 transition-all duration-200"
                  aria-label="Add to wishlist"
                >
                  <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 hover:fill-red-500 transition-colors" />
                </button>
              </div>

              {/* Product Details */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-gray-900 line-clamp-2 mb-3 leading-relaxed">
                  {item.name}
                </h3>

                {/* Price & Discount */}
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">{item.price}</span>
                    <span className="ml-3 text-base text-gray-500 line-through">
                      {item.originalPrice}
                    </span>
                  </div>
                  <span className="bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full">
                    {item.discount}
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
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}