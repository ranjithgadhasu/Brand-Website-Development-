import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'; // Removed useLocation since we don't need to track path changes anymore
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import CartPage from './pages/CartPage';

// 1. Sleek Minimalist Page Loader Overlay Component
const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-white dark:bg-neutral-950 flex flex-col items-center justify-center gap-4 transition-all duration-500">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-neutral-200 dark:border-neutral-800 rounded-full" />
        <div className="absolute inset-0 border-4 border-t-[#ff5722] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
      </div>
      <div className="text-xl font-black tracking-widest text-neutral-900 dark:text-white uppercase animate-pulse">
        VOLT<span className="text-[#ff5722]">.</span>
      </div>
    </div>
  );
};

// 2. Modified Layout Wrapper to only show loader on INITIAL site open
const MainLayout = () => {
  const [pageLoading, setPageLoading] = useState(true); // Start as true so it shows instantly on refresh

  useEffect(() => {
    // Simulate page paint settling delay
    const timer = setTimeout(() => {
      setPageLoading(false);
    }, 2000); 

    return () => clearTimeout(timer);
  }, []); // ⚡ FIXED: Empty array means this ONLY runs once when the app opens!

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col transition-colors duration-300">
      {/* If pageLoading is true, render full overlay block above everything */}
      {pageLoading && <PageLoader />}
      
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Main Website Routes (Includes Navbar, Footer, and Page Loader logic) */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/product/:productId" element={<ProductDetails />} />
            </Route>

            {/* Auth Routes (Hidden Navbar, Footer, and Global Page Loader) */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;