// src/pages/GiftCards.jsx
import React from "react";
import { Gift, CreditCard, Sparkles, ArrowRight } from "lucide-react";

const giftCards = [
  {
    id: 1,
    brand: "Amazon",
    description: "Shop millions of products",
    amounts: ["₹500", "₹1000", "₹2000", "₹5000"],
    image: "https://m.media-amazon.com/images/I/51wiwba-cIL.jpg",
  },
  {
    id: 2,
    brand: "Flipkart",
    description: "Fashion, electronics & more",
    amounts: ["₹500", "₹1000", "₹2500", "₹5000"],
    image: "https://storiesflistgv2.blob.core.windows.net/stories/2018/10/flipkartegv_mainbanner.jpg",
  },
  {
    id: 3,
    brand: "Starbucks",
    description: "Your favorite coffee & snacks",
    amounts: ["₹300", "₹500", "₹1000"],
    image: "https://m.media-amazon.com/images/I/41duljjD6+L._SY400_.jpg",
  },
  {
    id: 4,
    brand: "Uber",
    description: "Rides & food delivery credit",
    amounts: ["₹500", "₹1000", "₹2000"],
    image: "https://m.media-amazon.com/images/I/5118IKPmVtL.jpg",
  },
  {
    id: 5,
    brand: "Myntra",
    description: "Latest fashion & trends",
    amounts: ["₹500", "₹1000", "₹3000"],
    image: "https://constant.myntassets.com/giftcard/assets/img/giftCardBanner.jpg",
  },
  {
    id: 6,
    brand: "BookMyShow",
    description: "Movies, events & experiences",
    amounts: ["₹500", "₹1000", "₹2000"],
    image: "https://giftbig.s3.amazonaws.com/microsite/product/EGCGBBMS001/d/small_image/341_spayapi.jpg?appId=907",
  },
];

export default function GiftCards() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-4">
            <Gift className="w-12 h-12 text-purple-600" />
            Gift Cards & Vouchers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Surprise your loved ones with the perfect gift! Choose from top brands and instant delivery via email/SMS.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {giftCards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={card.image}
                  alt={`${card.brand} Gift Card`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">{card.brand}</h3>
                  <p className="text-sm opacity-90">{card.description}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <p className="text-sm text-gray-600 mb-3">Select Amount</p>
                  <div className="grid grid-cols-2 gap-3">
                    {card.amounts.map((amount) => (
                      <button
                        key={amount}
                        className="py-3 border-2 border-gray-300 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition font-semibold text-gray-800"
                      >
                        {amount}
                      </button>
                    ))}
                  </div>
                </div>

                <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-purple-700 transition flex items-center justify-center gap-3 group">
                  Buy Gift Card
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition" />
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                  <span>Instant Delivery • Valid Forever</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl p-8 text-center">
          <CreditCard className="w-16 h-16 text-purple-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Corporate Gifting & Bulk Orders
          </h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Need gift cards for employees, clients or events? Get special rates on bulk purchases.
          </p>
          <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-purple-700 transition">
            Contact Sales →
          </button>
        </div>
      </div>
    </div>
  );
}