import React from 'react';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-20 border-t border-gray-900 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 lg:gap-16">
        
        {/* Column 1: Brand Info */}
        <div className="space-y-5">
          <h3 className="text-white font-black text-4xl tracking-tight">
            VOLT<span className="text-[#ff5722]">.</span>
          </h3>
          <p className="text-lg md:text-xl leading-relaxed text-gray-400/90 max-w-sm">
            Premium audio and smart wearables engineered for performance, deep bass, and modern design.
          </p>
        </div>

        {/* Column 2: Shop Links */}
        <div className="space-y-5">
          <h4 className="text-white text-2xl font-bold tracking-wide uppercase text-sm text-gray-300">Shop</h4>
          <ul className="space-y-3.5 text-lg md:text-xl">
            <li><a href="#" className="hover:text-white transition-colors duration-200 block">Wireless Earbuds</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200 block">Smartwatches</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200 block">Gaming Headphones</a></li>
          </ul>
        </div>

        {/* Column 3: Support Links */}
        <div className="space-y-5">
          <h4 className="text-white text-2xl font-bold tracking-wide uppercase text-sm text-gray-300">Support</h4>
          <ul className="space-y-3.5 text-lg md:text-xl">
            <li><a href="#" className="hover:text-white transition-colors duration-200 block">Track Order</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200 block">Warranty Claim</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200 block">FAQs</a></li>
          </ul>
        </div>

        {/* Column 4: Socials & Copyright */}
        <div className="space-y-6">
          <h4 className="text-white text-2xl font-bold tracking-wide uppercase text-sm text-gray-300">Stay Connected</h4>
          <div className="flex space-x-5 items-center">
            <a href="#" className="text-gray-400 hover:text-[#ff5722] transition-colors duration-200 transform hover:-translate-y-0.5"><FiInstagram size={26} /></a>
            <a href="#" className="text-gray-400 hover:text-[#ff5722] transition-colors duration-200 transform hover:-translate-y-0.5"><FiTwitter size={26} /></a>
            <a href="#" className="text-gray-400 hover:text-[#ff5722] transition-colors duration-200 transform hover:-translate-y-0.5"><FiFacebook size={26} /></a>
            <a href="#" className="text-gray-400 hover:text-[#ff5722] transition-colors duration-200 transform hover:-translate-y-0.5"><FiYoutube size={26} /></a>
          </div>
          <p className="text-base md:text-lg text-gray-500 pt-2 border-t border-gray-900">
            &copy; {new Date().getFullYear()} VOLT Electronics. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;