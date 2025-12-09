"use client";
import React, { useEffect, useState } from "react";
import ProductCard from "./productCard";

export default function ProductListClient() {
  const [products, setProducts] = useState<any[]>([]);
  const [category, setCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(12);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = async () => {
    const params = new URLSearchParams();
    params.append('page', String(page));
    params.append('limit', String(limit));
    if (category) params.append('category', category);

    const res = await fetch(`/api/publicard?${params.toString()}`);
    const data = await res.json();
    setProducts(data.products || []);
    setTotalPages(data.totalPages || 1);
  };

  useEffect(() => { fetchProducts(); }, [page, category]);
  useEffect(() => {
    const handler = () => { fetchProducts(); };
    window.addEventListener('products_updated', handler);
    return () => window.removeEventListener('products_updated', handler);
  }, [page, category]);

  return (
    <div>
      <div className="mb-4 flex gap-2 items-center">
        <label className="text-sm">Filtrar por ciudad:</label>
        <select className="border p-2" value={category || ""} onChange={(e) => setCategory(e.target.value || null)}>
          <option value="">Todas</option>
          <option value="DemoCity">DemoCity</option>
          <option value="NewYork">NewYork</option>
          <option value="London">London</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p._id} _id={p._id} name={p.name} price={p.price} public_id={p.image_url || p.public_id} data={p} />
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        <button disabled={page <= 1} onClick={() => setPage((s) => Math.max(1, s - 1))} className="px-3 py-1 bg-gray-200 rounded">Anterior</button>
        <div className="px-3 py-1">Página {page} / {totalPages}</div>
        <button disabled={page >= totalPages} onClick={() => setPage((s) => s + 1)} className="px-3 py-1 bg-gray-200 rounded">Siguiente</button>
      </div>
    </div>
  );
}
