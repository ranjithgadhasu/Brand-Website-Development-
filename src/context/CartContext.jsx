// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // Renamed to match cart destructured in components

  // Add item or increment quantity if it exists
  const addToCart = (product) => {
    setCart((prevItems) => {
      // Your components generate an id incorporating color like: `${item.id}-${selectedColor}`
      const existingItem = prevItems.find((item) => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // If it's a new item, add it with a default quantity of 1
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Explicitly accepts exact absolute target quantity to match CartPage.jsx
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Named exactly to match removeFromCart(cartItem.id) inside CartPage.jsx
  const removeFromCart = (id) => {
    setCart((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);