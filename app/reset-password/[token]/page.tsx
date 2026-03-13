"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { resetPasswordRequest } from "./services/services";
import { useParams } from "next/navigation";
import SubmitButton from "@/app/components/SubmitButton";

const schema = z.object({
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres")
    .regex(/[A-Z]/, "Debe tener al menos una mayúscula")
    .regex(/[a-z]/, "Debe tener al menos una minúscula")
    .regex(/[0-9]/, "Debe tener al menos un número"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

type FormData = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const router = useRouter();
  const params = useParams<{ token: string }>();
  const token = params.token;

  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (!token) {
      setResetError("Token inválido o faltante.");
      router.push("/login");
    }
  }, [token, router]);

  const onSubmit = async (data: FormData) => {
    setResetError(null);
    setIsLoading(true);

    try {
      await resetPasswordRequest(token, data.password);
      setSuccess(true);
    } catch (error) {
      setResetError("Token inválido o expirado. Solicitá un nuevo enlace.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6]">
        <div className="text-center bg-white p-8 rounded-lg shadow-xl max-w-sm w-full">
          <CheckCircle2 className="h-16 w-16 text-[#10B981] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#1F2937]">Contraseña actualizada</h2>
          <p className="text-sm mt-2 text-[#6B7280]">Redirigiendo al login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6] px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-lg p-8">

        <h2 className="text-2xl font-bold text-center text-[#1F2937]">
          Nueva contraseña
        </h2>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-6">

          <div>
            <label className="mb-1 block text-sm font-medium text-[#6B7280]">
              Nueva Contraseña
            </label>
            <input
              {...form.register("password")}
              type="password"
              disabled={isLoading}
              placeholder="Ingresa tu nueva contraseña"
              className={`w-full rounded-md border ${
                form.formState.errors.password ? "border-[#EF4444]" : "border-gray-300"
              } px-3 py-2 text-[#1F2937] placeholder-[#6B7280] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
            />
            {form.formState.errors.password && (
              <p className="mt-1 text-sm text-[#EF4444]">
                {form.formState.errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#6B7280]">
              Confirmar Contraseña
            </label>
            <input
              {...form.register("confirmPassword")}
              type="password"
              disabled={isLoading}
              placeholder="Repite tu nueva contraseña"
              className={`w-full rounded-md border ${
                form.formState.errors.confirmPassword ? "border-[#EF4444]" : "border-gray-300"
              } px-3 py-2 text-[#1F2937] placeholder-[#6B7280] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
            />
            {form.formState.errors.confirmPassword && (
              <p className="mt-1 text-sm text-[#EF4444]">
                {form.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* ERROR */}
          {resetError && (
            <div className="flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-sm text-[#EF4444] border border-red-200">
              <span>{resetError}</span>
            </div>
          )}

          <SubmitButton
            text="Cambiar contraseña"
            textLoading="Actualizando"
            isLoading={isLoading}
          />

        </form>
      </div>
    </div>
  );
}