import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 
import { FiShoppingBag, FiArrowLeft, FiStar } from 'react-icons/fi';
import { toast, ToastContainer } from 'react-toastify';

// UNIFIED DATASET: Combining both mockProducts and freshDropsData
const allProductsDataset = [
  // From Products Catalog (mockProducts)
  { id: 1, name: 'Volt Budz 102', price: '1,499', category: 'Earbuds', rating: '4.5', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400&auto=format&fit=crop' },
  { id: 2, name: 'Matrix Smartwatch Pro', price: '2,999', category: 'Smartwatches', rating: '4.8', image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=400&auto=format&fit=crop' },
  { id: 3, name: 'Rockerz Headset X', price: '1,999', category: 'Headphones', rating: '4.2', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop' },
  { id: 4, name: 'Volt Nitro Pods', price: '1,199', category: 'Earbuds', rating: '4.4', image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=400&auto=format&fit=crop' },
  
  // From Fresh Drops Catalog (freshDropsData)
  { id: 101, name: 'Brillia - Black', category: 'Wearables', rating: '4.8', price: '2,299', image: 'https://www.fireboltt.com/cdn/shop/files/B0D2KK3DW4.MAIN_360x.jpg?v=1768650444' },
  { id: 102, name: 'Brillia - Blue', category: 'Wearables', rating: '4.9', price: '2,299', image: 'https://www.fireboltt.com/cdn/shop/files/B0D2K9SBZ5.MAIN_360x.jpg?v=1768650342' },
  { id: 103, name: 'Brillia - Champagne', category: 'Wearables', rating: '4.7', price: '2,299', image: 'https://www.fireboltt.com/cdn/shop/files/B0D2KGZZ4R.MAIN_360x.jpg?v=1768650980' },
  { id: 104, name: 'Brillia - Dark Grey', category: 'Wearables', rating: '4.6', price: '2,299', image: 'https://www.fireboltt.com/cdn/shop/files/B0D2KGBVX4.MAIN_360x.jpg?v=1768651568' },
  { id: 105, name: 'Fire-Lens Dune Smart Glasses', category: 'Smart Glasses', rating: '4.8', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/dune-jet-black_1_360x.png?v=1751093258' },
  { id: 106, name: 'Fire-Lens Sway Smart Glasses', category: 'Smart Glasses', rating: '4.9', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/sway-black_1_360x.png?v=1751096715' },
  { id: 107, name: 'Glitz - Black', category: 'Wearables', rating: '4.7', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GHN3JMB7.MAIN_360x.jpg?v=1772686653' },
  { id: 108, name: 'Glitz - Blush Rose Gold', category: 'Wearables', rating: '4.6', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GH7RPRCD.MAIN_360x.jpg?v=1772685585' },
  { id: 109, name: 'Glitz - Deep Navy', category: 'Wearables', rating: '4.8', price: '1,499', image: 'https://www.fireboltt.com/cdn/shop/files/B0GH7RL3NQ.MAIN_360x.jpg?v=1772686385' },
  { id: 110, name: 'Glitz - Gold', category: 'Wearables', rating: '4.9', price: '2,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GHN7H2S5.MAIN_360x.jpg?v=1772686485' },
  { id: 111, name: 'Glitz - Ivory Pearl', category: 'Wearables', rating: '4.7', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GH7Y4RML.MAIN_360x.jpg?v=1772686065' },
  { id: 112, name: 'Glitz - Lavender Mist', category: 'Wearables', rating: '4.6', price: '1,999', image: 'https://www.fireboltt.com/cdn/shop/files/B0GH83PWZW.MAIN_360x.jpg?v=1772685228' }
];

const ProductDetails = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Find the product by its numeric route id parameter
  const product = allProductsDataset.find((p) => p.id === Number(productId));

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Product Not Found</h2>
        <button onClick={() => navigate(-1)} className="mt-4 text-[#ff5722] font-bold underline cursor-pointer">
          Go Back
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to your cart!`);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 font-sans bg-white dark:bg-neutral-950 min-h-screen">
      <ToastContainer position="top-right" autoClose={2000} />
      
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-500 hover:text-black dark:hover:text-white font-bold transition-colors mb-8 cursor-pointer"
      >
        <FiArrowLeft size={20} /> Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Product Image Display */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 flex items-center justify-center border border-gray-100 dark:border-gray-800">
          <img 
            src={product.image} 
            alt={product.name} 
            className="max-h-[450px] object-contain rounded-2xl transform hover:scale-102 transition-transform duration-300"
          />
        </div>

        {/* Right Side: Product Details Content */}
        <div>
          <span className="text-sm tracking-widest font-black uppercase text-[#ff5722]">
            {product.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mt-2 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 mt-4 text-amber-500 font-bold text-xl">
            <FiStar className="fill-amber-500" />
            <span>{product.rating} / 5.0 Rating</span>
          </div>

          <p className="text-gray-500 dark:text-gray-400 mt-6 leading-relaxed text-md">
            Experience premium build quality and unparalleled utility with the {product.name}. Designed to perfectly fit your modern smart environment setup.
          </p>

          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Price</span>
            <div className="text-4xl font-black text-gray-900 dark:text-white mt-1">
              {String(product.price).startsWith('₹') ? product.price : `₹${product.price}`}
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-black dark:bg-white text-white dark:text-black hover:bg-[#ff5722] dark:hover:bg-[#ff5722] dark:hover:text-white transition-all duration-300 text-lg py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-3 cursor-pointer shadow-lg shadow-black/5"
            >
              <FiShoppingBag size={22} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;