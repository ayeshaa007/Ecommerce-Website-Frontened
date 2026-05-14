import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: "T-shirts with multiple colors, for men and lady",
      size: "medium",
      color: "blue",
      material: "Plastic",
      seller: "Artel Market",
      price: 78.99,
      qty: 9,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
    },
    {
      id: 2,
      title: "T-shirts with multiple colors, for men and lady",
      size: "medium",
      color: "blue",
      material: "Plastic",
      seller: "Best factory LLC",
      price: 39.0,
      qty: 3,
      image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=100&h=100&fit=crop",
    },
    {
      id: 3,
      title: "T-shirts with multiple colors, for men and lady",
      size: "medium",
      color: "blue",
      material: "Plastic",
      seller: "Artel Market",
      price: 170.5,
      qty: 1,
      image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=100&h=100&fit=crop",
    },
  ]);

  const [savedItems] = useState([
    {
      id: 10,
      title: "GoPro HERO6 4K Action Camera - Black",
      price: 99.5,
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200&h=200&fit=crop",
    },
    {
      id: 11,
      title: "GoPro HERO6 4K Action Camera - Black",
      price: 99.5,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop",
    },
    {
      id: 12,
      title: "GoPro HERO6 4K Action Camera - Black",
      price: 99.5,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop",
    },
    {
      id: 13,
      title: "GoPro HERO6 4K Action Camera - Black",
      price: 99.5,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
  ]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1, seller: "Official Store", size: "medium", color: "black", material: "Standard" }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    setCartItems((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i));
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = 60;
  const tax = 14;
  const total = subtotal - discount + tax;

  return (
    <CartContext.Provider value={{ cartItems, savedItems, addToCart, removeFromCart, updateQty, cartCount, subtotal, discount, tax, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
