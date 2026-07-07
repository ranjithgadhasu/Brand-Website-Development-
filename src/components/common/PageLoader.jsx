// components/PageLoader.jsx
import React from "react";

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-white dark:bg-neutral-950 flex flex-col items-center justify-center gap-4 transition-all duration-500">
      {/* Sleek Minimalist Spinner */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-neutral-200 dark:border-neutral-800 rounded-full" />
        <div className="absolute inset-0 border-4 border-t-[#ff5722] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
      </div>
      
      {/* VOLT Brand Accent Identifier text */}
      <div className="text-xl font-black tracking-widest text-neutral-900 dark:text-white uppercase animate-pulse">
        VOLT<span className="text-[#ff5722]">.</span>
      </div>
    </div>
  );
};

export default PageLoader;