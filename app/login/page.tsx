"use client";

import Link from "next/link";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginRequest } from "../login/services/services";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import SubmitButton from "../components/SubmitButton";

const loginSchema = z.object({
  email: z.string().email("Debe ser un email válido"),
  password: z.string().min(1, "La clave no puede estar vacía"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const [showPass, setShowPass] = useState(false);
  const [rememberSession, setRememberSession] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoginError(null);
      setIsLoading(true);
      const result = await loginRequest(data);

      const token = result.token;

      if (rememberSession) {
        localStorage.setItem("token", token);
      } else {
        sessionStorage.setItem("token", token);
      }

      router.push("/dashboard");

    } catch (error) {
      console.error("Error en login", error);
      setLoginError("Credenciales incorrectas. Por favor, intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="flex flex-grow items-center justify-center px-4">
        <div className="w-full max-w-md rounded-lg bg-[#F3F4F6] p-8 shadow-md">
          <h2 className="mb-6 text-center text-2xl font-bold text-[#1F2937]">
            Iniciar Sesión
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">

            {/* MAIL */}
            <div>
              <label htmlFor="mail" className="mb-1 block text-sm font-medium text-[#6B7280]">
                Email
              </label>
              <input
                {...register("email")}
                type="email"
                id="mail"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#1E3A8A] focus:outline-none focus:ring-1 focus:ring-[#1E3A8A]"
                placeholder="Ingresa tu email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-[#EF4444]">{errors.email.message}</p>
              )}
            </div>

            {/* CLAVE */}
            <div>
              <label htmlFor="clave" className="mb-1 block text-sm font-medium text-[#6B7280]">
                Clave
              </label>
              <div className="relative">
                <input
                  {...register("password")}
                  type={showPass ? "text" : "password"}
                  id="clave"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#1E3A8A] focus:outline-none focus:ring-1 focus:ring-[#1E3A8A]"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-[#EF4444]">{errors.password.message}</p>
              )}
            </div>

            {/* RECORDAR SESIÓN */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                role="checkbox"
                aria-checked={rememberSession}
                onClick={() => setRememberSession(!rememberSession)}
                className={`h-5 w-5 rounded border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:ring-offset-1 ${
                  rememberSession
                    ? "border-[#1E3A8A] bg-[#1E3A8A]"
                    : "border-gray-400 bg-white"
                }`}
              >
                {rememberSession && (
                  <svg className="h-full w-full text-white" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8l3.5 3.5L13 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <span
                className="cursor-pointer select-none text-sm text-[#6B7280]"
                onClick={() => setRememberSession(!rememberSession)}
              >
                Guardar sesión
              </span>
            </div>

            {/* ERROR GENERAL */}
            {loginError && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-[#EF4444]">
                {loginError}
              </p>
            )}

            <div className="flex items-center justify-end">
              <Link
                href="/forgot-password"
                className="text-sm text-[#1E3A8A] hover:text-[#3B82F6] hover:underline"
              >
                ¿Olvidaste tu clave?
              </Link>
            </div>

            <SubmitButton
              text="Ingresar"
              textLoading="Ingresando"
              isLoading={isLoading}
            />
          </form>

          <div className="mt-8 border-t border-gray-200 pt-6 text-center">
            <p className="text-sm text-[#6B7280]">
              ¿Aún no tienes una cuenta?{" "}
              <Link href="/signUp" className="text-[#1E3A8A] hover:text-[#3B82F6] hover:underline">
                Regístrate aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}