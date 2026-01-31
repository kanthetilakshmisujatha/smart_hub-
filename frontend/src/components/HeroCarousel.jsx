import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Zap, Tag } from "lucide-react";

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      bgGradient: "from-gray-100 via-gray-200 to-gray-300",
      leftBadge: {
        title: "BIG BACHAT DAYS",
        subtitle: "YOUR FAVOURITE DEALS",
        color: "from-blue-600 to-blue-800"
      },
      mainOffer: "UPTO 50% OFF*",
      secondaryOffer: "10% UP TO ₹15,000",
      discountLabel: "INSTANT DISCOUNT*",
      banks: ["AXIS BANK", "HDFC BANK", "KOTAK"],
      emiText: "NO COST EMI AVAILABLE",
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&h=800&fit=crop",
      accent: "from-yellow-400 to-orange-500"
    },
    {
      bgGradient: "from-orange-50 via-red-50 to-pink-50",
      leftBadge: {
        title: "MEGA SALE",
        subtitle: "ELECTRONICS BONANZA",
        color: "from-orange-600 to-red-600"
      },
      mainOffer: "UPTO 60% OFF*",
      secondaryOffer: "15% UP TO ₹20,000",
      discountLabel: "INSTANT CASHBACK*",
      banks: ["SBI", "ICICI BANK", "YES BANK"],
      emiText: "FLEXIBLE EMI OPTIONS",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=800&fit=crop",
      accent: "from-cyan-400 to-blue-500"
    },
    {
      bgGradient: "from-purple-50 via-pink-50 to-rose-50",
      leftBadge: {
        title: "SUPER SAVER",
        subtitle: "BEST DEALS INSIDE",
        color: "from-purple-600 to-pink-600"
      },
      mainOffer: "UPTO 70% OFF*",
      secondaryOffer: "12% UP TO ₹18,000",
      discountLabel: "BANK DISCOUNT*",
      banks: ["PAYTM", "PHONEPE", "GPAY"],
      emiText: "NO COST EMI AVAILABLE",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=800&fit=crop",
      accent: "from-green-400 to-emerald-500"
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full">
      <div className="relative h-96 md:h-[500px] lg:h-[600px] xl:h-[700px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className={`h-full bg-gradient-to-br ${slide.bgGradient} relative overflow-hidden flex`}>
              
              {/* Left Section - Offers */}
              <div className="flex-1 flex items-center justify-center p-6 md:p-12 z-10">
                <div className="text-center max-w-lg">
                  
                  {/* Badge */}
                  <div className={`bg-gradient-to-br ${slide.leftBadge.color} text-white inline-block px-8 py-6 rounded-3xl shadow-2xl mb-6 transform hover:scale-105 transition-transform relative`}>
                    <div className="absolute inset-0 bg-white/10 rounded-3xl animate-pulse"></div>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight relative z-10">
                      {slide.leftBadge.title}
                    </h3>
                    <p className="text-sm md:text-base font-bold mt-2 opacity-90 relative z-10">
                      {slide.leftBadge.subtitle}
                    </p>
                  </div>

                  {/* Divider with Icon */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 h-px bg-gray-400 opacity-30"></div>
                    <div className="w-10 h-10 rounded-full border-2 border-red-600 flex items-center justify-center bg-white shadow-lg">
                      <span className="text-red-600 text-2xl">⚡</span>
                    </div>
                    <div className="flex-1 h-px bg-gray-400 opacity-30"></div>
                  </div>

                  {/* Main Offer */}
                  <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">
                      {slide.mainOffer}
                    </span>
                  </h2>

                  {/* Secondary Offer Card */}
                  <div className="bg-white/90 backdrop-blur-sm inline-block px-8 py-4 rounded-2xl shadow-2xl mb-4">
                    <div className="flex items-center gap-4">
                      <span className="text-5xl md:text-6xl font-black text-red-600">
                        {slide.secondaryOffer.split(' ')[0]}
                      </span>
                      <div className="text-left">
                        <div className="text-sm md:text-base font-bold text-gray-700">
                          {slide.secondaryOffer.split(' ').slice(1, 3).join(' ')}
                        </div>
                        <div className="text-base md:text-xl font-black text-gray-900 whitespace-nowrap">
                          {slide.secondaryOffer.split(' ').slice(3).join(' ')}
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-black text-gray-900 mt-2">
                      {slide.discountLabel}
                    </div>
                  </div>

                  {/* Bank Logos */}
                  <div className="flex flex-wrap justify-center gap-3 mb-4">
                    {slide.banks.map((bank, i) => (
                      <div key={i} className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200">
                        <span className="text-xs md:text-sm font-bold text-gray-800">{bank}</span>
                      </div>
                    ))}
                  </div>

                  {/* EMI Text */}
                  <div className="bg-black text-white inline-block px-8 py-3 rounded-full text-sm md:text-base font-bold shadow-xl">
                    — {slide.emiText} —
                  </div>
                </div>
              </div>

              {/* Right Section - Product Image */}
              <div className="hidden md:flex flex-1 relative items-center justify-center p-8">
                <div className="relative w-full h-full max-w-2xl">
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-gray-200/30 rounded-2xl"></div>
                  <img
                    src={slide.image}
                    alt="Products"
                    className="w-full h-full object-contain drop-shadow-2xl"
                  />
                  <div className="absolute bottom-4 right-4 text-xs text-gray-600 bg-white/95 px-4 py-2 rounded-full shadow-lg font-semibold">
                    *T&C Apply
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white p-3 md:p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-20 group"
        >
          <ChevronLeft className="w-6 h-6 md:w-7 md:h-7 text-gray-800 group-hover:text-blue-600 transition-colors" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white p-3 md:p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-20 group"
        >
          <ChevronRight className="w-6 h-6 md:w-7 md:h-7 text-gray-800 group-hover:text-blue-600 transition-colors" />
        </button>

        {/* Progress Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all rounded-full ${
                index === currentSlide 
                  ? "bg-white w-12 h-3" 
                  : "bg-white/50 w-3 h-3 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-25px) rotate(12deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(-12deg); }
          50% { transform: translateY(-15px) rotate(-12deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        
        @keyframes shine {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 5s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        .animate-shine {
          animation: shine 3s ease-in-out infinite;
        }
        
        .delay-700 {
          animation-delay: 0.7s;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}