import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
/* ADDED */
import * as yup from 'yup';
import { Nube } from "@/models/Nube";
import { connectToDatabase } from "@/lib/db";

export async function POST(request: Request) {
  await connectToDatabase();

  const data = await request.formData();

  const image = data.get("file");
  const name = data.get("name");
  const city = data.get("city");
  const price = data.get("price");

  const productSchema = yup.object({
    name: yup.string().required('El nombre es obligatorio'),
    price: yup.number().typeError('Precio inválido').required('El precio es obligatorio').positive('El precio debe ser mayor que 0'),
  });

  try {
    // formData values might be non-string, coerce as needed
    await productSchema.validate({ name: String(name || ''), city: String(city || ''), price: Number(price), });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Datos inválidos' }, { status: 400 });
  }

  if (!image || !(image instanceof File)) {
    return NextResponse.json({ error: "No se ha subido ninguna imagen" }, { status: 400 });
  }

  const arrayBuffer = await image.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const uploadResult: any = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "productos" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    stream.end(buffer);
  });

  const product = await Nube.create({
    name,
    city,
    price: String(price),
    image_url: uploadResult.secure_url,
    public_id: uploadResult.public_id,
  });

  // Aquí agregas el return de éxito
  return NextResponse.json({
    message: 'Producto creado correctamente',
    product: product,  
  }, { status: 201 });
}

export async function PATCH(request: Request) {
  await connectToDatabase();
  const data = await request.formData();

  const id = data.get("id");
  if (!id) return NextResponse.json({ error: "Id requerido" }, { status: 400 });

  const name = data.get("name");
  const city = data.get("city");
  const price = data.get("price");
  const image = data.get("file");

  const productSchema = yup.object({
    name: yup.string().required('El nombre es obligatorio'),
    price: yup.number().typeError('Precio inválido').required('El precio es obligatorio').positive('El precio debe ser mayor que 0'),
  });

  try {
    await productSchema.validate({ name: String(name || ''), city: String(city || ''), price: Number(price) });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Datos inválidos' }, { status: 400 });
  }

  const product = await Nube.findById(String(id));
  if (!product) return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });

  // If new image provided, upload and remove previous
  if (image && image instanceof File) {
    // delete old image
    try {
      await cloudinary.uploader.destroy(product.public_id);
    } catch (e) {
      console.warn('No se pudo eliminar la imagen anterior:', e);
    }

    const arrayBuffer = await image.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult: any = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: 'productos' }, (error, result) => {
        if (error) reject(error);
        else resolve(result);
      });
      stream.end(buffer);
    });

    product.image_url = uploadResult.secure_url;
    product.public_id = uploadResult.public_id;
  }

  if (name) product.name = String(name);
  if (city) product.city = String(city);
  if (price) product.price = String(price);

  await product.save();

  return NextResponse.json({ message: 'Producto actualizado', product }, { status: 200 });
}

export async function DELETE(request: Request) {
  await connectToDatabase();

  try {
    const body = await request.json();
    const { id } = body;
    if (!id) return NextResponse.json({ error: 'Id requerido' }, { status: 400 });

    const product = await Nube.findById(String(id));
    if (!product) return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });

    try {
      await cloudinary.uploader.destroy(product.public_id);
    } catch (e) {
      console.warn('No se pudo eliminar la imagen de cloudinary:', e);
    }

    await product.deleteOne();

    return NextResponse.json({ message: 'Producto eliminado' }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Error en la petición' }, { status: 500 });
  }
}