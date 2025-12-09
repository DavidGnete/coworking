"use client";
import React from "react";

export default function AddToCartButton({ product }: { product: any }) {
  const addToCart = () => {
    try {
      const existing = typeof window !== 'undefined' ? localStorage.getItem('cart') : null;
      const cart = existing ? JSON.parse(existing!) : [];
      const itemIndex = cart.findIndex((i: any) => i._id === product._id);
      if (itemIndex > -1) {
        cart[itemIndex].quantity = (cart[itemIndex].quantity || 1) + 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      // dispatch event so listeners can update
      window.dispatchEvent(new Event('cart_updated'));
      alert('Agregado al carrito');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <button onClick={addToCart} className="w-full bg-green-600 text-white py-2 rounded">Agregar al carrito</button>
    </div>
  );
}
