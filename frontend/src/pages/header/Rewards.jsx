// src/pages/Rewards.jsx
import React, { useState } from "react";
import { Gift, Star, Wallet, Trophy, Sparkles, CreditCard, Users, ShoppingBag, TrendingUp, ChevronRight, Zap, Target, CheckCircle } from "lucide-react";
import Confetti from "react-confetti";

const userPoints = 2450;
const pointsToNextReward = 500;

const availableRewards = [
  {
    id: 1,
    brand: "Amazon",
    value: "₹500 Gift Card",
    pointsRequired: 5000,
    image: "https://rewards6.com/cdn/shop/products/AMZNIN10000_1939ccdc-55dc-4d0e-afc4-5160ffd37f1f_480x480.png?v=1522692708",
    color: "from-blue-500 to-cyan-500",
    iconColor: "text-blue-600"
  },
  {
    id: 2,
    brand: "Flipkart",
    value: "₹1000 Gift Card",
    pointsRequired: 10000,
    image: "https://storiesflistgv2.blob.core.windows.net/stories/2018/10/flipkartegv_mainbanner.jpg",
    color: "from-indigo-500 to-blue-600",
    iconColor: "text-indigo-600"
  },
  {
    id: 3,
    brand: "Starbucks",
    value: "₹300 Gift Card",
    pointsRequired: 3000,
    image: "https://preprodtsbstorage.blob.core.windows.net/cms/uploads/TSB_GC_indiacard_1_1_28dafb2bb6.png",
    color: "from-teal-500 to-cyan-400",
    iconColor: "text-teal-600"
  },
  {
    id: 4,
    brand: "Uber",
    value: "₹500 Ride Credit",
    pointsRequired: 5000,
    image: "https://images.indianexpress.com/2018/09/uber-gift-card-759.jpg",
    color: "from-gray-700 to-gray-900",
    iconColor: "text-gray-800"
  },
  {
    id: 5,
    brand: "Netflix",
    value: "1 Month Subscription",
    pointsRequired: 4000,
    image: "https://assets.stickpng.com/images/580b57fcd9996e24bc43c529.png",
    color: "from-red-600 to-red-700",
    iconColor: "text-red-600"
  },
  {
    id: 6,
    brand: "Zomato",
    value: "₹400 Food Credit",
    pointsRequired: 3500,
    image: "https://b.zmtcdn.com/images/logo/zomato_flat_bg_logo.svg",
    color: "from-orange-500 to-red-500",
    iconColor: "text-orange-600"
  }
];

export default function Rewards() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [redeemedId, setRedeemedId] = useState(null);
  const progressPercentage = ((userPoints % 5000) / 5000) * 100;

  const handleRedeem = (id) => {
    setRedeemedId(id);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-8 px-4">
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} recycle={false} numberOfPieces={300} gravity={0.15} />}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-90"></div>
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          <div className="relative z-10 p-10 text-white text-center">
            <Trophy className="w-16 h-16 mx-auto mb-4 drop-shadow-lg" />
            <h1 className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-md">
              My Rewards & Points
            </h1>
            <p className="text-xl opacity-95 max-w-2xl mx-auto">
              Earn points on every purchase and unlock exclusive rewards!
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <Wallet className="w-12 h-12 text-blue-600" />
              <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
            </div>
            <p className="text-gray-600 text-lg">Available Points</p>
            <p className="text-5xl font-bold text-blue-700 mt-3">{userPoints.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-2">Active & ready to redeem</p>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-xl p-8 text-white">
            <div className="flex items-center justify-between mb-6">
              <Target className="w-12 h-12 opacity-90" />
              <Zap className="w-8 h-8 animate-pulse" />
            </div>
            <p className="text-lg opacity-90">Next Reward In</p>
            <p className="text-5xl font-bold mt-3">{pointsToNextReward}</p>
            <p className="text-sm opacity-90 mt-2">points needed</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border border-cyan-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <Gift className="w-12 h-12 text-cyan-600" />
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-gray-600 text-lg">Total Rewards</p>
            <p className="text-5xl font-bold text-cyan-700 mt-3">12</p>
            <p className="text-sm text-gray-500 mt-2">Redeemed so far</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-blue-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Progress to Next Reward</h2>
            <span className="text-xl font-semibold text-blue-600">{userPoints % 5000} / 5000</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-end pr-4 transition-all duration-1500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            >
              <Star className="w-6 h-6 text-white drop-shadow" />
            </div>
          </div>
          <p className="text-center text-gray-600 mt-4">Just a little more to unlock your next gift!</p>
        </div>

        {/* Redeem Rewards */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-4">
              <Gift className="w-10 h-10 text-blue-600" />
              Redeem Your Points
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {availableRewards.map((reward) => {
              const canRedeem = userPoints >= reward.pointsRequired;
              const isRedeemed = redeemedId === reward.id;

              return (
                <div
                  key={reward.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl hover:border-blue-200 transition-all duration-300"
                >
                  <div className={`h-48 relative bg-gradient-to-br ${reward.color} p-6 flex items-center justify-center`}>
                    <img
                      src={reward.image}
                      alt={reward.brand}
                      className="max-h-32 max-w-full object-contain drop-shadow-2xl"
                    />
                    {isRedeemed && (
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold flex items-center gap-2 shadow-lg">
                        <CheckCircle className="w-5 h-5" />
                        Redeemed!
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{reward.brand}</h3>
                        <p className="text-lg text-gray-700">{reward.value}</p>
                      </div>
                      <Star className={`w-8 h-8 ${reward.iconColor} fill-current`} />
                    </div>

                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Required Points</span>
                        <span className="font-bold text-gray-900">{reward.pointsRequired.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full transition-all duration-1000 bg-gradient-to-r ${canRedeem ? 'from-green-500 to-emerald-500' : 'from-blue-400 to-cyan-400'}`}
                          style={{ width: `${Math.min((userPoints / reward.pointsRequired) * 100, 100)}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => canRedeem && handleRedeem(reward.id)}
                      disabled={!canRedeem || isRedeemed}
                      className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                        isRedeemed
                          ? 'bg-green-500 text-white shadow-lg'
                          : canRedeem
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-700 hover:to-cyan-600 shadow-xl transform hover:scale-105'
                          : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      }`}
                    >
                      {isRedeemed ? "Successfully Redeemed ✓" : canRedeem ? "Redeem Now" : "Not Enough Points"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* How to Earn */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl shadow-xl p-10 border border-blue-100">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
            How to Earn More Points
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShoppingBag, title: "Shop & Earn", desc: "Get points on every purchase", bonus: "10× points per ₹100" },
              { icon: Star, title: "Write Reviews", desc: "Share your experience", bonus: "50 points per review" },
              { icon: Users, title: "Refer Friends", desc: "Invite and both earn big", bonus: "500 points each" },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all">
                <div className="inline-flex p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-6 shadow-lg">
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                <p className="text-2xl font-bold text-blue-600">{item.bonus}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Tip */}
        <div className="text-center mt-12 text-gray-600">
          <Sparkles className="w-6 h-6 inline text-blue-500 mr-2" />
          <span className="font-medium">Pro Tip:</span> Points never expire — redeem anytime!
        </div>
      </div>
    </div>
  );
}