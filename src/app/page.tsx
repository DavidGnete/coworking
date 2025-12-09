import ProductListClient from "@/components/e-commerce/ProductListClient";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/models/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await getServerSession(authOptions as any);
  if (!session) {
    redirect('/login');
  }

  return (
    <main>
      <section className="w-full h-64 bg-gray-800 flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Bienvenido a Mi Tienda</h1>
          <p className="mt-2">Ropa y accesorios — descubre lo último</p>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <ProductListClient />
        </div>
      </section>
    </main>
  );
}
