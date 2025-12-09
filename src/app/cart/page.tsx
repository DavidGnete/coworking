"use client";
import React from "react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, remove, clear, count } = useCart();

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Carrito ({count})</h1>
      {items.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        <div className="space-y-4">
          {items.map((it: any) => (
            <div key={it._id} className="flex items-center justify-between bg-white p-4 rounded shadow">
              <div>
                <div className="font-bold">{it.name}</div>
                <div>Cantidad: {it.quantity}</div>
                <div>Precio: {it.price}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => remove(it._id)} className="bg-red-600 text-white px-3 py-1 rounded">Eliminar</button>
              </div>
            </div>
          ))}

          <div className="flex justify-between">
            <button onClick={() => clear()} className="bg-gray-600 text-white px-4 py-2 rounded">Vaciar carrito</button>
            <button className="bg-green-600 text-white px-4 py-2 rounded">Pagar</button>
          </div>
        </div>
      )}
    </div>
  );
}
