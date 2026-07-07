import React from 'react';
import { useNavigate } from "react-router-dom";


const DisplayWatches = () => {
    const navigate = useNavigate()
  return (
    <div className="display-watch-section w-full max-w-8xl mx-auto px-4 py-8">
      {/* Container Card */}
      <div className="display-watch-wrapper relative bg-gradient-to-r from-[#f5eae1] via-[#f1e3d7] to-[#e8d5c8] rounded-[2.5rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between overflow-hidden min-h-[600px]">
        
        {/* Left Side Content: Positioned prominently above/beside the images */}
        <div className="display-watch-content z-10 max-w-md space-y-6 text-center ml-150 md:text-left mb-8 md:mb-0">
          <h2 className="display-watch-title text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Upgrade <span className="text-gray-800 font-medium">Together.</span>
            <br />
            <span className="text-[#a66a38]">Save</span> Bigger.
          </h2>

          {/* Offer Badges */}
          <div className="display-watch-offers flex flex-wrap gap-3 justify-center md:justify-start">
            <div className="border border-dashed border-[#a66a38] bg-white/50 backdrop-blur-sm rounded-xl px-5 py-3 text-center">
              <span className="display-watch-offer block text-xs uppercase tracking-wider text-gray-500 font-semibold">Buy 2 & Get</span>
              <span className="text-xl font-black text-[#a66a38]">15% OFF</span>
            </div>
            <div className="border border-dashed border-[#a66a38] bg-white/50 backdrop-blur-sm rounded-xl px-5 py-3 text-center">
              <span className="display-watch-offer block text-xs uppercase tracking-wider text-gray-500 font-semibold">Buy 3 & Get</span>
              <span className="text-xl font-black text-[#a66a38]">25% OFF</span>
            </div>
          </div>

          {/* Call to Action Button */}
          <div className="pt-2">
            <button className="display-watch-btn bg-black text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:bg-[#ff5722] hover:text-white cursor-pointer transform hover:scale-105 tracking-wide shadow-md" onClick={() => navigate("/products")}>
              SHOP NOW
            </button>
          </div>
        </div>
        {/* Right Side Image Showcase */}
        <div className="display-watch-image-wrapper relative flex items-center justify-center w-full md:w-1/2 h-full">
          {/* Subtle background fluid/wave shape effect */}
          <div className="display-watch-bg absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent rounded-full filter blur-2xl transform scale-110" />
          
          <div className="display-watch-images relative flex items-center space-x-[-40px] md:space-x-[-60px]">
            {/* Black Smartwatch (Slightly behind/left) */}
            <img 
              src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=500&q=80" 
              alt="Black Smartwatch" 
              className="display-watch-image-one w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.15)] transform -rotate-6 hover:rotate-0 transition-transform duration-500 z-10"
            />
            {/* Silver/Grey Smartwatch (Foreground/right) */}
            <img 
              src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=500&q=80" 
              alt="Silver Smartwatch" 
              className="display-watch-image-two w-52 h-52 md:w-72 md:h-72 object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.2)] transform rotate-6 hover:rotate-0 transition-transform duration-500 z-20"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default DisplayWatches;