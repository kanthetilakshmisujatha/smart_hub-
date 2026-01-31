import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function DiscountBanners() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      bgColor: 'bg-gradient-to-r from-gray-100 to-gray-200',
      badge: {
        text: 'BIG REASON TO SHOP',
        subtext: 'YOUR FAVOURITE APPLIANCES',
        color: 'bg-gradient-to-br from-blue-600 to-blue-800'
      },
      offer: {
        main: 'UPTO 50% OFF*',
        secondary: '10% UP TO ₹15,000',
        label: 'INSTANT DISCOUNT*'
      },
      banks: ['AXIS BANK', 'HDFC BANK', 'KOTAK'],
      emi: 'NO COST EMI AVAILABLE',
      image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1600',
    },
    {
      id: 2,
      bgColor: 'bg-gradient-to-r from-orange-50 to-red-50',
      badge: {
        text: 'MEGA ELECTRONICS SALE',
        subtext: 'BEST DEALS OF THE SEASON',
        color: 'bg-gradient-to-br from-orange-600 to-red-600'
      },
      offer: {
        main: 'UPTO 60% OFF*',
        secondary: '15% UP TO ₹20,000',
        label: 'INSTANT CASHBACK*'
      },
      banks: ['SBI', 'ICICI BANK', 'YES BANK'],
      emi: 'NO COST EMI AVAILABLE',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600',
    },
    {
      id: 3,
      bgColor: 'bg-gradient-to-r from-purple-50 to-pink-50',
      badge: {
        text: 'SUPER SAVER DAYS',
        subtext: 'GRAB THE BEST OFFERS',
        color: 'bg-gradient-to-br from-purple-600 to-pink-600'
      },
      offer: {
        main: 'UPTO 70% OFF*',
        secondary: '12% UP TO ₹18,000',
        label: 'BANK DISCOUNT*'
      },
      banks: ['PAYTM', 'PHONEPE', 'AMAZON PAY'],
      emi: 'FLEXIBLE EMI OPTIONS',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600',
    },
  ];

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % banners.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[360px] md:h-[420px] lg:h-[480px]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-all duration-700 ${
              index === currentSlide
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-95'
            }`}
          >
            <div className={`h-full w-full ${banner.bgColor} flex`}>
              
              {/* LEFT CONTENT */}
              <div className="w-full md:w-1/2 flex items-center justify-center px-6 md:px-12 lg:px-20 z-10">
                <div className="max-w-xl text-center md:text-left">

                  <div className={`${banner.badge.color} text-white px-6 py-5 rounded-3xl shadow-xl inline-block mb-6`}>
                    <h3 className="text-2xl font-black uppercase">
                      {banner.badge.text}
                    </h3>
                    <p className="text-sm font-bold opacity-90 mt-1">
                      {banner.badge.subtext}
                    </p>
                  </div>

                  <h2 className="text-5xl md:text-6xl font-black text-red-600 mb-4">
                    {banner.offer.main}
                  </h2>

                  <div className="bg-white inline-block px-6 py-3 rounded-xl shadow-lg mb-4">
                    <div className="text-lg font-black text-gray-900">
                      {banner.offer.secondary}
                    </div>
                    <div className="text-sm font-bold text-gray-600">
                      {banner.offer.label}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {banner.banks.map((bank, i) => (
                      <span
                        key={i}
                        className="bg-white px-4 py-2 rounded-lg text-xs font-bold shadow"
                      >
                        {bank}
                      </span>
                    ))}
                  </div>

                  <div className="inline-block bg-black text-white px-6 py-2 rounded-full text-sm font-bold">
                    {banner.emi}
                  </div>
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="hidden md:block w-1/2 relative">
                <img
                  src={banner.image}
                  alt="banner"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-6 bg-white/90 px-3 py-1 rounded-full text-xs">
                  *T&C Apply
                </div>
              </div>

            </div>
          </div>
        ))}

        {/* ARROWS */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-xl z-20 hover:scale-110"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-xl z-20 hover:scale-110"
        >
          <ChevronRight />
        </button>

        {/* DOTS */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`rounded-full transition-all ${
                i === currentSlide
                  ? 'bg-red-600 w-8 h-3'
                  : 'bg-gray-400 w-3 h-3'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
