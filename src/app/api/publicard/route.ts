// app/api/products/route.ts
import { NextResponse } from "next/server";
import { Nube } from "@/models/Nube";
import  { connectToDatabase  } from "@/lib/db";

export async function GET(request: Request) {
  try {
    try {
      await connectToDatabase();
    } catch (connErr) {
      // If connection failed and we're running in dev, return a small mock dataset
      console.error("Mongo connection failed in publicard route:", connErr);
      if (process.env.NODE_ENV !== "production" || process.env.DEV_USE_MOCK === "true") {
        const mock = [
          { _id: "000000000000000000000001", name: "Coworking demo", price: "50000", public_id: "demo_img", image_url: "/images/demo.jpg", city: "DemoCity" },
        ];
        return NextResponse.json({ products: mock }, { status: 200 });
      }
      // rethrow so outer catch returns 500
      throw connErr;
    }

    // parse query params for pagination and filtering
    const url = new URL(request.url);
    const pageParam = Number(url.searchParams.get("page") || "1");
    const limitParam = Number(url.searchParams.get("limit") || "10");
    const category = url.searchParams.get("category") || url.searchParams.get("city") || null;

    const page = Math.max(1, isNaN(pageParam) ? 1 : pageParam);
    const limit = Math.max(1, isNaN(limitParam) ? 10 : limitParam);

    const filter: any = {};
    if (category) {
      filter.city = category;
    }

    const total = await Nube.countDocuments(filter);
    const totalPages = Math.ceil(total / limit) || 1;
    const skip = (page - 1) * limit;

    const products = await Nube.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean();

    return NextResponse.json({ products, totalPages, currentPage: page }, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Error al cargar productos" },
      { status: 500 }
    );
  }
}