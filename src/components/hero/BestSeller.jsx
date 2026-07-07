import React from 'react';
import { useCart } from '../../context/CartContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const bestSellersData = [
  {
    id: 1,
    title: 'Rise Luxe Black',
    specs: '1.85" HD Display | Rotating Crown',
    price: '₹1,399',
    originalPrice: '₹14,999',
    discount: '90% off',
    image: 'https://www.fireboltt.com/cdn/shop/files/luxe-black_360x.png?v=1775036706',
    colorHex: '#2b2b2b'
  },
  {
    id: 2,
    title: 'Axiom - Black',
    specs: '1.43" AMOLED | 1000 NITS Brightness',
    price: '₹2,499',
    originalPrice: '₹5,999',
    discount: '58% off',
    image: 'https://www.fireboltt.com/cdn/shop/files/B0GGHGWZVM.MAIN_cadacbf5-f9b9-4e1d-a250-962ef74b47aa_360x.jpg?v=1770012206',
    colorHex: '#1f2022'
  },
  {
    id: 3,
    title: 'FirePods Aero Luxe',
    specs: '50H Playtime | Custom EQ Profile',
    price: '₹899',
    originalPrice: '₹9,999',
    discount: '91% off',
    image: 'https://www.fireboltt.com/cdn/shop/files/luxe-white_360x.png?v=1775036639',
    colorHex: '#d1d5db'
  },
  {
    id: 4,
    title: 'FirePods Aero Drift TWS',
    specs: '50H Playtime | Custom EQ Profile',
    price: '₹799',
    originalPrice: '₹8,999',
    discount: '91% off',
    image: 'https://www.fireboltt.com/cdn/shop/files/luxe-blue_360x.png?v=1775036685',
    colorHex: '#1d4ed8'
  },
  {
    id: 5,
    title: 'Ninja Blaze - Onyx Black',
    specs: '2.01" HD Display | BT Calling | Metal Finish',
    price: '₹1,499',
    originalPrice: '₹14,999',
    discount: '90% off',
    image: 'https://www.fireboltt.com/cdn/shop/files/B0GGHGWZVM.MAIN_cadacbf5-f9b9-4e1d-a250-962ef74b47aa_360x.jpg?v=1770012206',
    colorHex: '#2b2b2b'
  },
  {
    id: 6,
    title: 'FirePods Aero Luxe',
    specs: '50H Playtime | Custom EQ Profile',
    price: '₹899',
    originalPrice: '₹9,999',
    discount: '58% off',
    image: 'https://www.fireboltt.com/cdn/shop/files/luxe-black_360x.png?v=1775036706',
    colorHex: '#1f2022'
  },
  {
    id: 7,
    title: 'FirePods Aero Luxe',
    specs: '50H Playtime | Custom EQ Profile',
    price: '₹899',
    originalPrice: '₹9,999',
    discount: '91% off',
    image: 'https://www.fireboltt.com/cdn/shop/files/luxe-white_360x.png?v=1775036639',
    colorHex: '#d1d5db'
  },
  {
    id: 8,
    title: 'FirePods Aero Luxe',
    specs: '50H Playtime | Custom EQ Profile',
    price: '₹799',
    originalPrice: '₹8,999',
    discount: '91% off',
    image: 'https://www.fireboltt.com/cdn/shop/files/luxe-blue_360x.png?v=1775036685',
    colorHex: '#e5e7eb'
  }
];

const BestSeller = () => { 
  const { addToCart } = useCart();

  const handleProductAddToCart = (product) => {
    const numericPrice = Number(product.price.replace(/[^0-9.-]/g, ""));
    
    addToCart({
      id: `bs-${product.id}`, 
      productId: product.id,
      name: product.title,
      price: numericPrice, 
      image: product.image,
      color: 'Default',
      quantity: 1
    });

    toast.success(`${product.title} added to cart!`, {
      position: "bottom-right",
      autoClose: 2500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    });
  };

  return (
    <section className="best-seller-section w-full max-w-8xl mx-auto px-6 py-16 font-sans bg-white dark:bg-neutral-950">
      <ToastContainer />
      
      {/* Section Header */}
      <div className="best-seller-header mb-10">
        <h2 className="best-seller-title text-3xl font-black text-neutral-900 dark:text-white tracking-tight md:text-6xl">
          Best <span className="text-[#ff5722]">Sellers</span>
        </h2>
        <div className="best-seller-tabs flex gap-8 mt-4 border-b border-neutral-100 dark:border-neutral-800 pb-3 text-xl font-bold">
          <span className="best-seller-tab-active text-neutral-900 dark:text-white border-b-2 border-neutral-900 dark:border-white pb-3 cursor-pointer">
            Trending Now
          </span>
        </div>
      </div>

      {/* Product Grid - Direct Data Render */}
      <div className="best-seller-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {bestSellersData.map((product) => (
          <div 
            key={product.id} 
            className="best-seller-card group flex flex-col justify-between bg-white dark:bg-neutral-900 rounded-3xl p-5 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-neutral-100 dark:border-neutral-800 h-[560px]"
          >
            {/* Image Frame */}
            <div className="relative bg-[#f7f7f8] dark:bg-neutral-800 rounded-2xl w-full h-[280px] flex items-center justify-center overflow-hidden p-6">
              <img 
                src={product.image} 
                alt={product.title} 
                className="max-h-full max-w-full h-auto w-auto object-contain transform group-hover:scale-105 transition-transform duration-500 ease-out drop-shadow-[0_10px_15px_rgba(0,0,0,0.04)]"
              />
            </div>

            {/* Content Info Box */}
            <div className="pt-4 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-extrabold text-neutral-900 dark:text-white text-base md:text-2xl leading-snug truncate">
                    {product.title}
                  </h3>
                  <span 
                    className="block w-4 h-4 rounded-full border border-white dark:border-neutral-700 ring-1 ring-neutral-200 dark:ring-neutral-800 shadow-inner flex-shrink-0 mt-1" 
                    style={{ backgroundColor: product.colorHex }}
                  />
                </div>
                
                <p className="text-2xl text-neutral-400 dark:text-neutral-500 truncate tracking-wide">
                  {product.specs}
                </p>
              </div>

              {/* Pricing Grid Row */}
              <div className="flex items-baseline gap-2 flex-wrap pt-2">
                <span className="text-2xl font-black text-neutral-900 dark:text-white">{product.price}</span>
                <span className="text-xl text-neutral-400 dark:text-neutral-500 line-through font-medium">{product.originalPrice}</span>
                <span className="bg-[#ffebe5] text-[#ff5722] text-[18px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                  {product.discount}
                </span>
              </div>
            </div>

            {/* Bottom Row Actions */}
            <div className="flex items-center justify-between gap-3 pt-4 mt-2 border-t border-neutral-50 dark:border-neutral-800/50">
              <button 
                onClick={() => handleProductAddToCart(product)}
                className="bg-black cursor-pointer dark:hover:bg-[#ff5722] dark:hover:text-white dark:bg-white text-white dark:text-black hover:bg-[#ff5722] font-extrabold text-xs h-15 px-6 rounded-xl transition-colors flex-1 tracking-wide uppercase"
              >
                Add to Cart
              </button>
              <button className="text-[#ff5722] cursor-pointer text-1xl hover:text-[#e64a19] font-bold h-11 px-3 transition-colors flex items-center justify-center hover:underline whitespace-nowrap">
                Learn more
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSeller;