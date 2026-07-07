// Loader.jsx
import React from 'react'; // Pure UI, no useState needed here!

export const ProductSkeleton = () => {
  return (
    <div className="best-seller-card animate-pulse flex flex-col justify-between bg-neutral-100 dark:bg-neutral-900 rounded-3xl p-5 border border-neutral-200 dark:border-neutral-800 h-[560px]">
      {/* Image Box */}
      <div className="bg-neutral-300 dark:bg-neutral-800 rounded-2xl w-full h-[280px]" />

      <div className="pt-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="h-6 bg-neutral-300 dark:bg-neutral-800 rounded-md w-3/4" />
            <div className="w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-800 flex-shrink-0 mt-1" />
          </div>
          <div className="h-5 bg-neutral-300 dark:bg-neutral-800 rounded-md w-11/12" />
        </div>

        <div className="flex items-baseline gap-3 pt-2">
          <div className="h-6 bg-neutral-300 dark:bg-neutral-800 rounded-md w-16" />
          <div className="h-5 bg-neutral-300 dark:bg-neutral-800 rounded-md w-12" />
          <div className="h-6 bg-neutral-300 dark:bg-neutral-800 rounded-md w-14" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-4 mt-2 border-t border-neutral-200 dark:border-neutral-800/50">
        <div className="bg-neutral-300 dark:bg-neutral-800 h-15 rounded-xl flex-1" />
        <div className="bg-neutral-300 dark:bg-neutral-800 h-11 rounded-xl w-24" />
      </div>
    </div>
  );
};