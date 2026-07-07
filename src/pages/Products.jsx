import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import FreshDrops from "../components/products/FreshDrops";

const mockProducts = [
  { id: 1, name: 'Volt Budz 102', price: 1499, category: 'Earbuds', rating: 4.5, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400&auto=format&fit=crop' },
  { id: 2, name: 'Matrix Smartwatch Pro', price: 2999, category: 'Smartwatches', rating: 4.8, image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=400&auto=format&fit=crop' },
  { id: 3, name: 'Rockerz Headset X', price: 1999, category: 'Headphones', rating: 4.2, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop' },
  { id: 4, name: 'Volt Nitro Pods', price: 1199, category: 'Earbuds', rating: 4.4, image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=400&auto=format&fit=crop' },
];

const Products = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [searchQuery, setSearchQuery] = useState(location.state?.globalSearch || '');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    if (location.state?.globalSearch !== undefined) {
      setSearchQuery(location.state.globalSearch);
    }
  }, [location.state]);

  const filteredProducts = mockProducts.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-8xl mx-auto px-4 py-8">
      {/* Category Pills Header Block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 border-b border-gray-100 dark:border-gray-800 pb-5">
        <div>
          <h1 className="text-5xl font-black uppercase tracking-tight">Products <span className='text-[#ff5722]'>Catalog</span></h1>
          {searchQuery && (
            <p className="text-xs text-gray-400 mt-1">
              Filtered by search results for: <span className="text-brand-light font-bold">"{searchQuery}"</span>
            </p>
          )}
        </div>
        
        <div className="flex flex-wrap gap-4">
          {['All', 'Earbuds', 'Smartwatches', 'Headphones'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 text-md font-bold uppercase tracking-wider rounded-xl transition-all ${
                selectedCategory === cat 
                  ? 'bg-black text-white dark:bg-white dark:text-black shadow-md' 
                  : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid View Loop */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800 mb-12">
          <p className="text-gray-500 font-medium">No devices match your search filters in the catalog.</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} 
            className="mt-4 text-xs font-bold text-brand-light uppercase tracking-wider underline cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-4 relative group flex flex-col justify-between hover:shadow-xl transition-all duration-300">
              <div>
                <div className="w-full h-88 bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden relative flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-300" />
                  <button className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-full shadow-sm text-gray-700 dark:text-gray-300 hover:text-red-500">
                    <FiHeart size={26}/>
                  </button>
                </div>
                <div className="mt-4 px-1">
                  <span className="text-sm tracking-widest text-brand-light font-bold uppercase">{product.category}</span>
                  <h3 className="text-md font-bold mt-0.5 text-gray-900 dark:text-white line-clamp-1">{product.name}</h3>
                  <div className="flex items-center gap-1 mt-1.5 text-amber-500 text-2xl font-semibold">
                    <span>★</span> <span>{product.rating}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-50 dark:border-gray-800/50 px-1 flex items-center justify-between">
                <span className="text-lg font-black text-gray-900 dark:text-white">₹{product.price}</span>
                <button onClick={() => navigate(`/product/${product.id}`)} className="bg-black dark:bg-white text-white dark:text-black text-md px-4 py-2.5 dark:hover:bg-[#ff5722] rounded-xl font-bold hover:bg-[#ff5722] dark:hover:bg-brand-light  dark:hover:text-white transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Passing the parent global query state here */}
      <FreshDrops globalSearchQuery={searchQuery} />
    </div>
  );
};

export default Products;