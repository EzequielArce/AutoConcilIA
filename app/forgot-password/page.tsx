"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { ArrowLeft, Mail, CheckCircle2 } from "lucide-react";
import { forgotPasswordRequest } from "./services/services";
import SubmitButton from "../components/SubmitButton";

const schema = z.object({
  email: z.string().email("Ingresa un correo electrónico válido"),
});

type FormData = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [forgotError, setForgotError] = useState<string | null>(null);
  const [lastEmail, setLastEmail] = useState<string>("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setForgotError(null);
    setIsLoading(true);

    try {
      await forgotPasswordRequest(data.email);
      setLastEmail(data.email);
      setSuccess(true);
    } catch (error) {
      setForgotError("No pudimos procesar tu solicitud. Intentá de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    setResendSuccess(false);

    try {
      await forgotPasswordRequest(lastEmail);
      setResendSuccess(true);
    } catch (error) {
      setResendSuccess(false);
    } finally {
      setResendLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6] px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8 text-center">

          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#1F2937]">Revisa tu correo</h2>
          <p className="text-sm text-[#6B7280] mt-3">
            Te enviamos un enlace para restablecer tu contraseña a{" "}
            <span className="font-semibold text-[#1F2937]">{lastEmail}</span>.
          </p>
          <p className="text-xs text-[#6B7280] mt-2">
            Si no lo ves, revisa tu carpeta de spam.
          </p>

          {/* REENVIAR */}
          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-sm text-[#6B7280] mb-3">¿No recibiste el correo?</p>

            {resendSuccess ? (
              <p className="text-sm text-green-600 font-medium">
                Enlace reenviado correctamente.
              </p>
            ) : (
              <button
                onClick={handleResend}
                disabled={resendLoading}
                className="inline-flex items-center gap-2 rounded-md border border-[#1E3A8A] px-4 py-2 text-sm font-semibold text-[#1E3A8A] transition-colors hover:bg-[#1E3A8A] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {resendLoading ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Reenviando...
                  </>
                ) : (
                  <>
                    <Mail size={15} />
                    Reenviar enlace
                  </>
                )}
              </button>
            )}
          </div>

          <Link
            href="/login"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] hover:text-[#3B82F6]"
          >
            <ArrowLeft size={16} />
            Volver al login
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6] px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8">

        <h2 className="text-2xl font-bold text-center text-[#1F2937]">
          Recuperar contraseña
        </h2>
        <p className="text-sm text-center text-[#6B7280] mt-2">
          Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña.
        </p>

        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-4 mt-6">
          <div>
            <label className="text-sm text-[#6B7280]">Email</label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-[#6B7280]" />
              <input
                {...form.register("email")}
                type="email"
                disabled={isLoading}
                placeholder="correo@ejemplo.com"
                className={`w-full rounded-md border ${
                  form.formState.errors.email ? "border-[#EF4444]" : "border-gray-300"
                } py-2 pl-10 pr-3 text-[#1F2937] focus:ring-1 focus:ring-[#1E3A8A] outline-none disabled:opacity-50`}
              />
            </div>
            {form.formState.errors.email && (
              <p className="mt-1 text-xs text-[#EF4444]">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          {forgotError && (
            <div className="flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-sm text-[#EF4444] border border-red-200">
              <span>{forgotError}</span>
            </div>
          )}

          <SubmitButton
            text="Enviar enlace"
            textLoading="Enviando"
            isLoading={isLoading}
          />
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 text-sm text-[#6B7280] hover:text-[#1E3A8A]"
          >
            <ArrowLeft size={16} />
            Volver al login
          </Link>
        </div>

      </div>
    </div>
  );
}