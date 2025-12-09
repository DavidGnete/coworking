"use client";
/* import MercadoPagoWallet from "./MercadoPago"; */
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import Image from "next/image";
import { useState } from "react";
import axios from "axios";



interface ProductCardProps {
  data: any;
  _id: string;
  name: string;
  price: string | number;
  public_id: string;
}

const ProductCard : React.FC<ProductCardProps> = ({ _id, name, price, public_id, data }) => {
  const router = useRouter();



  // Convertir precio a centavos — más robusto con strings (quita símbolos)
  const numericPrice = typeof price === "number" ? price : Number(String(price).replace(/[^0-9.-]+/g, "")) || 0;
  const amountInCents = Math.round(numericPrice * 100);

  return (
    <>
      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg
      overflow-hidden border border-gray-200
      cursor-pointer hover:shadow-2xl transform hover:-translate-y-1 transition mb-6" onClick={() => router.push(`/file/${_id}`)}>
        <div className="relative w-full h-56 md:h-64 lg:h-56">
          <Image
            src={public_id}
            alt={name}
            width={900}
            height={400}
            crop="fill"
            gravity="auto"
            className="object-cover w-full h-full"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
          />
        </div>

      </div>
    </>
  );
};

export default ProductCard;