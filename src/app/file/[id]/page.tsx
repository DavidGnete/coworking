import { connectToDatabase } from "@/lib/db";
import { Nube } from "@/models/Nube";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/models/auth";
import EditProductForm from "@/components/e-commerce/EditProductForm";
import AddToCartButton from "@/components/e-commerce/AddToCartButton";

interface Params {
  params: { id: string };
}

export default async function ProductPage({ params }: Params) {
  await connectToDatabase();
  const id = params.id;
  const product = await Nube.findById(id).lean();

  const session = await getServerSession(authOptions as any);
  const role = (session?.user as any)?.role || "user";

  if (!product) {
    return <div className="p-8 text-center">Producto no encontrado</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2">
          <img src={product.image_url} alt={product.name} className="w-full h-auto rounded-md" />
          <h1 className="text-3xl font-bold mt-4">{product.name}</h1>
          <p className="text-xl mt-2">Precio: {product.price}</p>
          <p className="text-md mt-2">Ciudad: {product.city}</p>
        </div>

        <div>
          {role === "admin" ? (
            <EditProductForm product={product} />
          ) : (
            <AddToCartButton product={product} />
          )}
        </div>
      </div>
    </div>
  );
}
