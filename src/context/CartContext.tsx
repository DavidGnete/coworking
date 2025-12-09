"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

type CartItem = any;

interface CartContextValue {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart');
      if (raw) setItems(JSON.parse(raw));
    } catch (e) {
      console.error(e);
    }

    const handler = () => {
      try {
        const raw = localStorage.getItem('cart');
        setItems(raw ? JSON.parse(raw) : []);
      } catch (e) { console.error(e); }
    };

    window.addEventListener('cart_updated', handler);
    return () => window.removeEventListener('cart_updated', handler);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(items));
    } catch (e) { console.error(e); }
  }, [items]);

  const add = (item: CartItem) => {
    setItems((prev) => {
      const idx = prev.findIndex(p => p._id === item._id);
      if (idx > -1) {
        const copy = [...prev]; copy[idx].quantity = (copy[idx].quantity || 1) + 1; return copy;
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    window.dispatchEvent(new Event('cart_updated'));
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter(p => p._id !== id));
    window.dispatchEvent(new Event('cart_updated'));
  };

  const clear = () => { setItems([]); window.dispatchEvent(new Event('cart_updated')); };

  return (
    <CartContext.Provider value={{ items, add, remove, clear, count: items.reduce((s, i) => s + (i.quantity || 1), 0) }}>
      {children}
    </CartContext.Provider>
  );
};
