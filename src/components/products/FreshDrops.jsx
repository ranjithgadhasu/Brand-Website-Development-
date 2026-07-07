import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FiHeart, FiSearch } from 'react-icons/fi';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const freshDropsData = [
  { id: 101, name: 'Brillia - Black', title: 'Brillia - Black', category: 'Wearables', rating: '4.8', price: '2,299', image: 'https://www.fireboltt.com/cdn/shop/files/B0D2KK3DW4.MAIN_360x.jpg?v=1768650444' },
  { id: 102, name: 'Brillia - Blue', title: 'Brillia - Blue', category: 'Wearables', rating: '4.9', price: '2,299', image: 'https://www.fireboltt.com/cdn/shop/files/B0D2K9SBZ5.MAIN_360x.jpg?v=1768650342' },
  { id: 103, name: 'Brillia - Champagne', title: 'Brillia - Champagne', category: 'Wearables', rating: '4.7', price: '2,299', image: 'https://www.fireboltt.com/cdn/shop/files/B0D2KGZZ4R.MAIN_360x.jpg?v=1768650980' },
  { id: 104, name: 'Brillia - Dark Grey', title: 'Brillia - Dark Grey', category: 'Wearables', rating: '4.6', price: '2,299', image: 'https://www.fireboltt.com/cdn/shop/files/B0D2KGBVX4.MAIN_360x.jpg?v=1768651568' },
  { id: 105, name: 'Fire-Lens Dune Smart Glasses', title: 'Fire-Lens Dune Smart Glasses', category: 'Smart Glasses', rating: '4.8', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/dune-jet-black_1_360x.png?v=1751093258' },
  { id: 106, name: 'Fire-Lens Sway Smart Glasses', title: 'Fire-Lens Sway Smart Glasses', category: 'Smart Glasses', rating: '4.9', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/sway-black_1_360x.png?v=1751096715' },
  { id: 107, name: 'Glitz - Black', title: 'Glitz - Black', category: 'Wearables', rating: '4.7', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GHN3JMB7.MAIN_360x.jpg?v=1772686653' },
  { id: 108, name: 'Glitz - Blush Rose Gold', title: 'Glitz - Blush Rose Gold', category: 'Wearables', rating: '4.6', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GH7RPRCD.MAIN_360x.jpg?v=1772685585' },
  { id: 109, name: 'Glitz - Deep Navy', title: 'Glitz - Deep Navy', category: 'Wearables', rating: '4.8', price: '1,499', image: 'https://www.fireboltt.com/cdn/shop/files/B0GH7RL3NQ.MAIN_360x.jpg?v=1772686385' },
  { id: 110, name: 'Glitz - Gold', title: 'Glitz - Gold', category: 'Wearables', rating: '4.9', price: '2,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GHN7H2S5.MAIN_360x.jpg?v=1772686485' },
  { id: 111, name: 'Glitz - Ivory Pearl', title: 'Glitz - Ivory Pearl', category: 'Wearables', rating: '4.7', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GH7Y4RML.MAIN_360x.jpg?v=1772686065' },
  { id: 112, name: 'Glitz - Lavender Mist', title: 'Glitz - Lavender Mist', category: 'Wearables', rating: '4.6', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GH83PWZW.MAIN_360x.jpg?v=1772685228' }
];

const FreshDrops = ({ globalSearchQuery = "" }) => {
  const navigate = useNavigate();
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Keep internal component state clean if global navigation updates
  useEffect(() => {
    setLocalSearchQuery('');
  }, [globalSearchQuery]);

  const categories = ['All', ...new Set(freshDropsData.map(p => p.category))];

  const filteredProducts = freshDropsData.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    
    // Choose local sub-search override if present, otherwise fall back to global input search
    const operationalQuery = (localSearchQuery || globalSearchQuery).toLowerCase().trim();
    
    const matchesSearch = 
      product.name.toLowerCase().includes(operationalQuery) ||
      product.title.toLowerCase().includes(operationalQuery) ||
      product.category.toLowerCase().includes(operationalQuery);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="w-full max-w-8xl mx-auto px-2 py-16 font-sans bg-white dark:bg-neutral-950">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-neutral-900 dark:text-white tracking-tight md:text-6xl">
            Fresh <span className="text-[#ff5722]">Drops</span>
          </h2>
          
          <div className="flex flex-wrap gap-6 mt-6 border-b border-neutral-100 dark:border-neutral-800 pb-3 text-lg font-bold">
            {categories.map((category) => (
              <span
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`pb-3 cursor-pointer transition-colors ${
                  selectedCategory === category
                    ? 'text-neutral-900 dark:text-white border-b-2 border-neutral-900 dark:border-white'
                    : 'text-gray-400 dark:text-gray-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {category} {selectedCategory === category ? `(${filteredProducts.length})` : ''}
              </span>
            ))}
          </div>
        </div>

        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 dark:text-gray-500">
            <FiSearch size={20} />
          </span>
          <input
            type="text"
            placeholder="Filter current view..."
            value={localSearchQuery || globalSearchQuery}
            onChange={(e) => setLocalSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff5722] transition-all font-medium text-sm shadow-sm"
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
          <p className="text-xl text-gray-500 dark:text-gray-400 font-semibold">
            No fresh drops found matching filters
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-4 relative group flex flex-col justify-between hover:shadow-xl transition-all duration-300">
              <div>
                <div className="w-full h-[320px] bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center overflow-hidden relative p-2">
                  <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 rounded-2xl" />
                  <button className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-full shadow-sm text-gray-700 dark:text-gray-300 hover:text-red-500 cursor-pointer">
                    <FiHeart size={26}/>
                  </button>
                </div>
                <div className="mt-4 px-1">
                  <span className="text-sm tracking-widest font-bold uppercase text-gray-400 dark:text-gray-500">{product.category}</span>
                  <h3 className="text-md font-bold mt-0.5 text-gray-900 dark:text-white line-clamp-1">{product.name}</h3>
                  <div className="flex items-center gap-1 mt-1.5 text-amber-500 text-2xl font-semibold">
                    <span>★</span> <span>{product.rating}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-50 dark:border-gray-800/50 px-1 flex items-center justify-between">
                <span className="text-lg font-black text-gray-900 dark:text-white">
                  {product.price.startsWith('₹') ? product.price : `₹${product.price}`}
                </span>
                <button onClick={() => navigate(`/product/${product.id}`)} className="bg-black dark:bg-white text-white dark:text-black text-md px-4 py-2.5 rounded-xl hover:bg-[#ff5722] font-bold hover:text-white hover:bg-[#ff5722] transition-colors cursor-pointer">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FreshDrops;