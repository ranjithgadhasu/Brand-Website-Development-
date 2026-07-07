import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiArrowLeft, FiShoppingBag } from 'react-icons/fi';

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  // --- FIX APPLIED HERE ---
  // Safely scrub any strings, replace commas, and parse into integers for accurate mathematical evaluation
  const subtotalAmount = cart.reduce((acc, currentItem) => {
    const rawPrice = currentItem.price ? String(currentItem.price).replace(/[^0-9]/g, '') : '0';
    const numericPrice = parseInt(rawPrice, 10) || 0;
    return acc + (numericPrice * currentItem.quantity);
  }, 0);

  const shippingFee = subtotalAmount > 0 ? 0 : 0; 
  const totalAmount = subtotalAmount + shippingFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-white dark:bg-gray-950">
        <div className="w-30 h-30 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl flex items-center justify-center text-gray-400 mb-6 shadow-sm">
          <FiShoppingBag size={50} />
        </div>
        <h2 className="text-5xl font-black mb-2 text-gray-900 dark:text-white">Your Cart is Empty</h2>
        <p className="text-gray-500 text-xl max-w-sm mb-8">Looks like you haven't discovered your next premium setup match yet.</p>
        <Link to="/" className="bg-black dark:bg-white text-white dark:text-black font-bold px-6 py-6 rounded-xl text-sm shadow-md hover:bg-brand-light dark:hover:bg-brand-light dark:hover:text-white transition-all">
          Explore Products
        </Link>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white font-sans transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Modern Nav Header Block */}
        <div className="flex items-center gap-3 mb-8">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 border border-gray-100 cursor-pointer dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-xl text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all"
            aria-label="Go back"
          >
            <FiArrowLeft size={30} />
          </button>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">Shopping Cart</h1>
          <span className="text-xl font-bold bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 px-3 py-1 rounded-full border border-gray-200/50 dark:border-gray-800">
            {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* --- LEFT ITEM LIST HOUSING --- */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((cartItem) => {
              // Format the line items safely as well using the same sanitation rule
              const itemCleanPrice = parseInt(String(cartItem.price).replace(/[^0-9]/g, ''), 10) || 0;
              
              return (
                <div 
                  key={cartItem.id} 
                  className="flex flex-col sm:flex-row gap-4 items-center justify-between p-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm"
                >
                  {/* Product Core Meta Section */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-30 h-20 bg-gray-50 dark:bg-gray-950 rounded-xl p-2 border border-gray-100 dark:border-gray-800 flex items-center justify-center flex-shrink-0">
                      <img src={cartItem.image} alt={cartItem.name} className="max-h-full max-w-full object-contain rounded-lg" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-sm sm:text-xl line-clamp-1">{cartItem.name}</h3>
                      {cartItem.color && <p className="text-md text-brand-light font-semibold mt-0.5">Variant: {cartItem.color}</p>}
                      <p className="text-sm font-black text-gray-900 dark:text-white mt-2 sm:hidden">
                        ₹{(itemCleanPrice * cartItem.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  {/* Counter Actions & Controls Frame Layout */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-none pt-3 sm:pt-0 border-gray-100 dark:border-gray-800">
                    <div className="flex items-center border border-gray-200 dark:border-gray-800 rounded-xl p-1 bg-gray-50 dark:bg-gray-950">
                      <button 
                        onClick={() => updateQuantity(cartItem.id, cartItem.quantity - 1)}
                        className="p-2 text-gray-500 cursor-pointer hover:text-black dark:hover:text-white transition-colors disabled:opacity-40"
                        disabled={cartItem.quantity <= 1}
                      >
                        <FiMinus size={25} />
                      </button>
                      <span className="w-8 text-center text-xl font-bold text-gray-900 dark:text-white">{cartItem.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
                        className="p-2 text-gray-500 cursor-pointer hover:text-black dark:hover:text-white transition-colors"
                      >
                        <FiPlus size={25} />
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="hidden sm:block text-xl font-black text-gray-900 dark:text-white min-w-[80px] text-right">
                        ₹{(itemCleanPrice * cartItem.quantity).toLocaleString('en-IN')}
                      </span>
                      <button 
                        onClick={() => removeFromCart(cartItem.id)}
                        className="text-gray-400 cursor-pointer hover:text-red-500 p-2 border border-gray-100 dark:border-gray-800 hover:border-red-100 dark:hover:border-red-950/40 rounded-xl transition-all"
                        aria-label="Remove item from layout"
                      >
                        <FiTrash2 size={25} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            <Link to="/" className="inline-flex cursor-pointer items-center gap-2 text-md font-bold uppercase tracking-wider text-gray-400 hover:text-brand-light transition-colors pt-2">
              <FiArrowLeft size={20} /> Continue Shopping
            </Link>
          </div>

          {/* --- RIGHT PRICING CALCULATION SIDEBAR --- */}
          <div className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 space-y-6 lg:sticky lg:top-6">
            <h2 className="text-4xl font-black text-gray-900 dark:text-white">Order Summary</h2>
            <div className="space-y-3 text-xl text-gray-500 border-b border-gray-200 dark:border-gray-800 pb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900 dark:text-white">₹{subtotalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="text-green-500 font-bold uppercase tracking-wide text-1xl">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Security Tax</span>
                <span className="font-bold text-gray-900 text-3xl dark:text-white">₹0</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-gray-900 dark:text-white">Total Estimated</span>
              <span className="text-2xl font-black text-brand-light">₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>

            <button className="w-full cursor-pointer bg-black dark:bg-white text-white dark:text-black font-bold py-4 rounded-xl text-xl shadow-md hover:bg-[#ff5722] dark:hover:bg-[[#ff5722]] dark:hover:text-white active:scale-[0.99] transition-all">
              Proceed To Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;