"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { AlertCircle, Activity, Lock, Mail, Sparkles } from "lucide-react";
import { fetchPublicSettings } from "@/lib/api";

interface LoginFormData {
  email: string;
  password: string;
}

export default function AdminLoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [logoUrl, setLogoUrl] = useState<string>("/Logo-Persegi.jpeg");
  const router = useRouter();

  useEffect(() => {
    fetchPublicSettings().then(st => {
      if (st && (st["site_logo_square"] || st["site_logo"])) {
        setLogoUrl(st["site_logo_square"] || st["site_logo"]);
      }
    }).catch(() => {});
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
      const response = await fetch(`${apiUrl}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Invalid credentials.");
      }

      // Save token & user in localStorage
      localStorage.setItem("admin_token", result.token);
      localStorage.setItem("admin_user", JSON.stringify(result.user));
      localStorage.setItem("admin_last_activity", Date.now().toString());

      // Redirect to Admin Dashboard Overview
      router.push("/admin");
    } catch (err: any) {
      setErrorMessage(err.message || "Connection to Laravel API failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center relative py-12 px-4">
      
      {/* Soft layout background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

      {/* Login Card */}
      <div className="w-full max-w-md p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xl relative overflow-hidden">
        
        {/* Glowing border top accent */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-teal-650 to-emerald-500" />

        {/* Card Header Branding */}
        <div className="flex flex-col items-center text-center gap-2 mb-8">
          <img
            src={logoUrl || "/Logo-Persegi.jpeg"}
            alt="Klinik Amelia Medica"
            className="w-16 h-16 object-contain rounded-2xl shadow-sm border border-slate-100 mb-1 bg-white"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/Logo-Persegi.jpeg";
            }}
          />
          <div>
            <h2 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
              Admin Portal
            </h2>
            <p className="text-slate-500 text-xs mt-1 font-semibold">
              Klinik Amelia Medica — Masuk untuk mengelola data klinik &amp; layanan.
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-4 mb-6 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs flex items-start gap-2.5 shadow-sm font-semibold">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-650" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          
          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-450">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required.",
                  pattern: {
                    value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: "Please enter a valid email address.",
                  },
                })}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50/50 border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 text-xs outline-none transition-all font-semibold placeholder-slate-400"
                placeholder="name@example.com"
              />
            </div>
            {errors.email && (
              <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-450">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                {...register("password", {
                  required: "Password is required.",
                })}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50/50 border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 text-xs outline-none transition-all font-semibold placeholder-slate-450"
                placeholder="••••••••"
              />
            </div>
            {errors.password && (
              <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 mt-2 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-teal-800/60 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4 shrink-0" />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
}
