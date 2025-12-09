"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

interface Props {
  product: any;
}

const schema = yup.object({
  name: yup.string().required("El nombre es obligatorio"),
  price: yup.number().typeError("Precio inválido").required("El precio es obligatorio"),
  city: yup.string().required("La ciudad es obligatoria"),
});

export default function EditProductForm({ product }: Props) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: product.name,
      price: product.price,
      city: product.city,
    }
  });

  const onSubmit = async (values: any) => {
    try {
      const form = new FormData();
      form.append('id', product._id);
      form.append('name', values.name);
      form.append('price', String(values.price));
      form.append('city', values.city);
      const fileInput: any = document.getElementById('edit-file-input');
      if (fileInput && fileInput.files && fileInput.files[0]) {
        form.append('file', fileInput.files[0]);
      }

      const res = await fetch('/api/nube', { method: 'PATCH', body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error actualizando');
      alert('Producto actualizado');
      // reload to show changes
      window.location.reload();
    } catch (err: any) {
      alert(err.message || 'Error');
    }
  };

  const handleDelete = async () => {
    if (!confirm('¿Eliminar producto?')) return;
    try {
      const res = await fetch('/api/nube', { method: 'DELETE', body: JSON.stringify({ id: product._id }), headers: { 'Content-Type': 'application/json' } });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al eliminar');
      alert('Producto eliminado');
      window.location.href = '/';
    } catch (err: any) {
      alert(err.message || 'Error');
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-2">Editar Producto</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <label className="text-sm">Nombre</label>
        <input className="border p-2" {...register('name')} />
        {errors.name && <span className="text-red-500">{(errors.name as any).message}</span>}

        <label className="text-sm">Precio</label>
        <input className="border p-2" {...register('price')} />
        {errors.price && <span className="text-red-500">{(errors.price as any).message}</span>}

        <label className="text-sm">Ciudad</label>
        <input className="border p-2" {...register('city')} />
        {errors.city && <span className="text-red-500">{(errors.city as any).message}</span>}

        <label className="text-sm">Nueva imagen (opcional)</label>
        <input id="edit-file-input" type="file" accept="image/*" />

        <div className="flex gap-2 mt-3">
          <button disabled={isSubmitting} className="bg-blue-600 text-white px-4 py-2 rounded">Guardar</button>
          <button type="button" onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Eliminar</button>
        </div>
      </form>
    </div>
  );
}
