"use client";
import { ToastContainer, toast } from 'react-toastify';
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object({
  email: yup.string().email('Email inválido').required('Email requerido'),
  password: yup.string().required('Contraseña requerida'),
});

export default function LoginPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (values: any) => {
    try {
      const res = await signIn('credentials', { email: values.email, password: values.password, redirect: false });
      if (res?.error) {
        toast.error('Usuario o contraseña incorrectos');
        return;
      }
      toast.success('Bienvenido');
      router.push('/');
    } catch (err) {
      console.error(err);
      toast.error('Error de autenticación');
    }
  };

  return (
    <div className="grid place-items-center h-screen">
      <div className="shadow-lg p-5  border-t-4 border-green-400 bg-white border-">
        <h1 className="text-xl font-bold my-4">Ingresa a la plataforma</h1>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
          <input type="email" placeholder="ingresa email" {...register('email')} />
          {errors.email && <span className="text-red-500">{(errors.email as any).message}</span>}

          <input type="password" placeholder="password" {...register('password')} />
          {errors.password && <span className="text-red-500">{(errors.password as any).message}</span>}

          <button disabled={isSubmitting} className="bg-blue-600 text-white font-bold px-6 py-2 rounded border-t-4 border-green-400 cursor-pointer">Sign In</button>

          <button type="button" onClick={() => signIn("google", { callbackUrl: "/" })} className="bg-blue-600 text-white font-bold px-6 py-2 rounded border-green-400 w-fit cursor-pointer">Google</button>

          <Link className="text-sm mt-3 text-right" href={"/register"}>¿No tienes cuenta? <span className="underline">Registrate </span></Link>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
}
