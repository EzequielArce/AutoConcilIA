"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react"; 
import { signUpRequest } from "./services/services";
import { useRouter } from "next/navigation";
import SubmitButton from "../components/SubmitButton";

const registerSchema = z.object({
  firstName: z.string().min(2, "El nombre es muy corto"),
  lastName: z.string().min(2, "El apellido es muy corto"),
  username: z.string().min(4, "El usuario debe tener al menos 4 caracteres"),
  email: z.string().email("Email inválido"),
  role: z.enum(["OPERADOR", "AUDITOR"], {
    message: "Debes seleccionar un rol",
  }),
  password: z.string()
    .min(8, "Mínimo 8 caracteres")
    .regex(/[A-Z]/, "Debe tener al menos una mayúscula")
    .regex(/[a-z]/, "Debe tener al menos una minúscula")
    .regex(/[0-9]/, "Debe tener al menos un número"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

type SignUpFormData = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [signUpError, setSignUpError] = useState<string | null>(null);
  const [signUpSuccess, setSignUpSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<SignUpFormData>({
    resolver: zodResolver(registerSchema),
  });

  const router = useRouter();

  const onSubmit = async (data: SignUpFormData) => {
    setSignUpError(null);
    setSignUpSuccess(false);
    setIsLoading(true);

    try {
      const dataUser = {
        firstName: data.firstName,
        lastName: data.lastName,
        username: data.username,
        email: data.email,
        role: data.role,
        password: data.password,
      };

      await signUpRequest(dataUser);

      setSignUpSuccess(true);

      setTimeout(() => {
        router.push("/login");
      }, 2500);

    } catch (error) {
      setSignUpError("El email o el nombre de usuario ya están en uso.");
      console.error("Error en registro", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F3F4F6] px-4 py-12">
      <div className="w-full max-w-lg rounded-lg bg-white p-8 shadow-xl">
        <h2 className="mb-6 text-center text-2xl font-bold text-[#1F2937]">Crear Cuenta</h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-[#6B7280]">Nombre</label>
              <input
                {...register("firstName")}
                disabled={isLoading}
                className={`w-full rounded-md border ${errors.firstName ? "border-[#EF4444]" : "border-gray-300"} px-3 py-2 text-[#1F2937] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
              />
              {errors.firstName && <p className="mt-1 text-xs text-[#EF4444]">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-[#6B7280]">Apellido</label>
              <input
                {...register("lastName")}
                disabled={isLoading}
                className={`w-full rounded-md border ${errors.lastName ? "border-[#EF4444]" : "border-gray-300"} px-3 py-2 text-[#1F2937] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
              />
              {errors.lastName && <p className="mt-1 text-xs text-[#EF4444]">{errors.lastName.message}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#6B7280]">Nombre de Usuario</label>
            <input
              {...register("username")}
              disabled={isLoading}
              placeholder="Ej: juan.perez"
              className={`w-full rounded-md border ${errors.username ? "border-[#EF4444]" : "border-gray-300"} px-3 py-2 text-[#1F2937] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
            />
            {errors.username && <p className="mt-1 text-xs text-[#EF4444]">{errors.username.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#6B7280]">Email</label>
            <input
              {...register("email")}
              type="email"
              disabled={isLoading}
              className={`w-full rounded-md border ${errors.email ? "border-[#EF4444]" : "border-gray-300"} px-3 py-2 text-[#1F2937] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
            />
            {errors.email && <p className="mt-1 text-xs text-[#EF4444]">{errors.email.message}</p>}
          </div>

          {/* Rol */}
          <div className="flex flex-col gap-2">
            <label htmlFor="role" className="text-sm font-medium">Tipo de Usuario</label>
            <select
              {...register("role")}
              disabled={isLoading}
              className={`border rounded-lg p-2 bg-white shadow-sm disabled:opacity-50 ${errors.role ? "border-[#EF4444]" : "border-gray-300"}`}
              defaultValue=""
            >
              <option value="">Selecciona un rol</option>
              <option value="OPERADOR">Operador</option>
              <option value="AUDITOR">Auditor</option>
            </select>
            {errors.role && <p className="mt-1 text-xs text-[#EF4444]">{errors.role.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-[#6B7280]">Contraseña</label>
            <div className="relative">
              <input
                {...register("password")}
                type={showPass ? "text" : "password"}
                disabled={isLoading}
                className={`w-full rounded-md border ${errors.password ? "border-[#EF4444]" : "border-gray-300"} px-3 py-2 pr-10 text-[#1F2937] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-[#EF4444]">{errors.password.message}</p>}
          </div>

          {/* Confirmar Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-[#6B7280]">Repetir contraseña</label>
            <div className="relative">
              <input
                {...register("confirmPassword")}
                type={showConfirmPass ? "text" : "password"}
                disabled={isLoading}
                className={`w-full rounded-md border ${errors.confirmPassword ? "border-[#EF4444]" : "border-gray-300"} px-3 py-2 pr-10 text-[#1F2937] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
              />
              <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">
                {showConfirmPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.confirmPassword && <p className="mt-1 text-xs text-[#EF4444]">{errors.confirmPassword.message}</p>}
          </div>

          {/* ERROR */}
          {signUpError && (
            <div className="flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-sm text-[#EF4444] border border-red-200">
              <span>{signUpError}</span>
            </div>
          )}

          {/* ÉXITO */}
          {signUpSuccess && (
            <div className="flex items-center gap-2 rounded-md bg-green-50 px-3 py-2 text-sm text-[#22C55E] border border-green-200">
              <span>¡Cuenta creada con éxito! Redirigiendo al login...</span>
            </div>
          )}

          {/* BOTÓN */}
          <SubmitButton
            text="Registrarse"
            textLoading="Registrando"
            isLoading={isLoading}
          />
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-[#6B7280]">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="font-semibold text-[#1E3A8A] hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}