"use client";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";

const schema = yup.object({
  name: yup.string().required('Nombre requerido'),
  email: yup.string().email('Email inválido').required('Email requerido'),
  password: yup.string().min(6, 'Mínimo 6 caracteres').required('Contraseña requerida'),
});

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (values: any) => {
    try {
      const res = await axios.post('/api/register', values);
      toast.success('Gracias por registrarte');
      (document.querySelector('form') as HTMLFormElement)?.reset();
    } catch (err: any) {
      console.error(err);
      toast.error(err?.response?.data?.error || 'Error al registrar usuario');
    }
  };

  return (
    <div className="grid place-items-center h-screen">
      <div className="shadow-lg p-5  border-t-4 border-green-400 bg-white ">
        <h1 className="text-xl font-bold my-4">Registrate</h1>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
          <input type="text" placeholder="Nombre Completo" {...register('name')} />
          {errors.name && <span className="text-red-500">{(errors.name as any).message}</span>}

          <input type="email" placeholder="ingresa email" {...register('email')} />
          {errors.email && <span className="text-red-500">{(errors.email as any).message}</span>}

          <input type="password" placeholder="password" {...register('password')} />
          {errors.password && <span className="text-red-500">{(errors.password as any).message}</span>}

          <button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white font-bold px-6 py-2 rounded border-t-4 border-green-400 cursor-pointer">Registrate</button>

          <Link className="text-sm mt-3 text-right" href={"/login"}>¿Ya tienes cuenta? <span className="underline">Inicia Sesion </span></Link>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
}