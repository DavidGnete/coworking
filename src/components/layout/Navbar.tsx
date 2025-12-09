"use client"
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Links() {
  // CartProvider wraps the app in layout.tsx; useCart is safe here
  const { count } = useCart();

  return (
    <nav>
      <div className="flex gap-8 items-center text-white font-bold text-2xl">
        <Link href="/">Inicio</Link>
        <Link href="/Newimage">Subir Image</Link>
        <Link href="/cart" className="ml-4">Carrito ({count})</Link>
      </div>
    </nav>
  );
}