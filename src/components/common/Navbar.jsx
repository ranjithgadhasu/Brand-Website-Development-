import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiMoon, FiSun, FiShoppingCart, FiHeart, FiUser, FiSearch } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const { darkMode, setDarkMode } = useTheme();
  const { cart } = useCart();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Contact', path: '/contact' },
  ];

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setNavSearch(value);
    navigate('/products', { state: { globalSearch: value } });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- MAIN HEADER ROW --- */}
        <div className="flex items-center justify-between h-20 lg:h-28 gap-3">
          
          {/* Logo - Always Visible */}
          <Link to="/" className="text-2xl font-black tracking-wider text-black dark:text-white shrink-0">
            VOLT<span className="text-brand-light">.</span>
          </Link>

          {/* Desktop Search Bar (Visible only on Large Screens 1024px+) */}
          <div className="hidden lg:flex relative flex-1 max-w-md mx-4 group">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-light transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search gadgets, earbuds, watches..."
              value={navSearch}
              onChange={handleSearchChange}
              className="input-sizeTab w-full h-12 pl-11 pr-4 py-2 text-base rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-light dark:focus:border-brand-light transition-colors"
            />
          </div>

          {/* Nav Links (Visible on Tablet & Desktop: 768px+) */}
          <div className="hidden md:flex items-center gap-5 lg:gap-6 shrink-0">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={({ isActive }) => 
                  `font-semibold text-sm lg:text-base transition-colors ${
                    isActive 
                      ? 'text-[#ff5722]' 
                      : 'text-gray-600 dark:text-gray-300 hover:text-brand-light dark:hover:text-brand-light'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action Icons (Visible on Tablet & Desktop: 768px+) */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4 shrink-0">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 cursor-pointer text-gray-600 dark:text-gray-300 hover:text-[#ff5722] transition-colors">
              {darkMode ? <FiSun size={22} /> : <FiMoon size={22} />}
            </button>
            <button className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-[#ff5722] cursor-pointer transition-colors">
              <FiHeart size={22} />
              <span className="absolute top-[-05px] right-1 bg-brand-light text-black dark:text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
            </button>
            
            <button 
              onClick={() => navigate('/cart')} 
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-[#ff5722] cursor-pointer transition-colors"
            >
              <FiShoppingCart size={22} />
              {totalCartCount > 0 && (
                <span className="absolute top-[-05px] right-1 bg-brand-light text-black dark:text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button onClick={() => navigate('/login')} className="p-2 text-gray-600 dark:text-gray-300 hover:text-[#ff5722] cursor-pointer transition-colors">
              <FiUser size={22} />
            </button>
          </div>

          {/* Mobile Hamburguer Toggle Button (Hidden on Tablet 768px+) */}
          <div className="md:hidden flex items-center space-x-3 ml-auto">
            <button onClick={() => setDarkMode(!darkMode)} className="text-gray-600 dark:text-gray-300 p-1">
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 dark:text-gray-300 focus:outline-none p-1">
              {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>

        {/* --- TABLET EXCLUSIVE SEARCH ROW (768px to 1023px) --- */}
        <div className="hidden md:flex lg:hidden pb-4 relative group">
          <FiSearch className="absolute left-4 top-1/3 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-light transition-colors" size={18} />
          <input 
            type="text"
            placeholder="Search gadgets, earbuds, watches..."
            value={navSearch}
            onChange={handleSearchChange}
            className="w-full h-11 pl-11 pr-4 py-2 text-sm rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-light dark:focus:border-brand-light transition-colors"
          />
        </div>

      </div>

      {/* --- MOBILE DRAWER NAVIGATION (Below 768px) --- */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 pt-2 pb-5 space-y-3">
          <div className="relative w-full group py-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text"
              placeholder="Search products..."
              value={navSearch}
              onChange={handleSearchChange}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-brand-light"
            />
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                onClick={() => setIsOpen(false)} 
                className={({ isActive }) => 
                  `block px-3 py-2 text-sm rounded-xl font-semibold transition-colors ${
                    isActive 
                      ? 'text-[#ff5722] bg-gray-50 dark:bg-gray-800/50' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="flex justify-around pt-4 border-t border-gray-100 dark:border-gray-800">
            <button className="flex items-center space-x-1.5 text-xs text-gray-600 dark:text-gray-300"><FiHeart /> <span>Wishlist</span></button>
            
            <Link to="/cart" onClick={() => setIsOpen(false)} className="flex items-center space-x-1.5 text-xs text-gray-600 dark:text-gray-300 relative">
              <FiShoppingCart /> 
              <span>Cart</span>
              {totalCartCount > 0 && (
                <span className="ml-1 bg-brand-light text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                  {totalCartCount}
                </span>
              )}
            </Link>
            <button onClick={() => { navigate('/login'); setIsOpen(false); }} className="flex items-center space-x-1.5 text-xs text-gray-600 dark:text-gray-300"><FiUser /> <span>Profile</span></button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;