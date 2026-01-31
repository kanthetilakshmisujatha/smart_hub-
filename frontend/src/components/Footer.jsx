import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Logo & Tagline */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">
            BNR <span className="text-blue-600">SMART</span> HUB
          </h2>
          <p className="text-gray-400 text-lg uppercase tracking-wider">
            Buy | Sell | Exchange
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Address & Contact */}
          <div>
            <h3 className="text-xl font-semibold text-blue-600 mb-4">Contact Us</h3>
            <p className="text-gray-300 leading-relaxed">
              Bazar St, Swarna Bharathi Nagar,<br />
              West Gudur, Andhra Pradesh 524101
            </p>
            <p className="mt-4 text-gray-300">
              <span className="font-medium">Phone:</span> 092956 58999
            </p>
            <p className="text-sm text-gray-500 mt-2">
              📍 4VX3+M3 West Gudur, Andhra Pradesh
            </p>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-xl font-semibold text-blue-600 mb-4">Working Hours</h3>
            <ul className="text-gray-300 space-y-2">
              <li><span className="font-medium">Sunday:</span> 10:00 AM – 8:00 PM</li>
              <li><span className="font-medium">Monday – Saturday:</span> 9:00 AM – 9:00 PM</li>
            </ul>
            <p className="text-sm text-gray-500 mt-4">Open Now</p>
          </div>

          {/* Extra Section (Optional - can add links later) */}
          <div>
            <h3 className="text-xl font-semibold text-blue-600 mb-4">Visit Us</h3>
            <p className="text-gray-300">
              Best deals on mobiles, laptops, accessories & more!<br />
              Exchange your old devices at great prices.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} BNR Kryons. All Rights Reserved.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Designed with Kryons...
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;