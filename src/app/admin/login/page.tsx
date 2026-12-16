"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Feather, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Falha na autenticação.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Erro de conexão com a Redação.");
      setLoading(false);
    }
  };

  return (
    <div className="font-admin flex min-h-screen flex-col items-center justify-center bg-[#120e0b] px-4 py-10 text-amber-50">
      <div className="w-full max-w-md border border-amber-500/30 bg-[#1b1510] p-7 shadow-2xl sm:p-9">
        <div className="mb-6 text-center">
          <div className="wax-seal mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-amber-300/60">
            <Feather className="h-6 w-6 text-amber-100" />
          </div>
          <p className="font-meta text-[10px] font-bold uppercase tracking-[0.28em] text-amber-400">
            Portal Interno • Acesso Exclusivo
          </p>
          <h1 className="mt-1 font-masthead text-3xl font-black text-amber-100">
            Redação do Profeta
          </h1>
          <p className="mt-1 text-sm text-amber-200/70">
            Área restrita a funcionários autorizados da redação.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="border border-red-500/40 bg-red-950/60 px-3.5 py-2.5 text-sm text-red-200">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200/80">
              <Mail className="h-3.5 w-3.5 text-amber-400" />
              E-mail Corporativo
            </label>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-amber-500/30 bg-[#120e0b] px-3.5 py-2.5 text-sm text-amber-50 placeholder:text-amber-200/30 focus:border-amber-400 focus:outline-none"
              placeholder="nome@profetadiario.com"
            />
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-200/80">
              <Lock className="h-3.5 w-3.5 text-amber-400" />
              Senha de Acesso
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-amber-500/30 bg-[#120e0b] px-3.5 py-2.5 text-sm text-amber-50 placeholder:text-amber-200/30 focus:border-amber-400 focus:outline-none"
              placeholder="••••••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 bg-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#140e09] transition-colors hover:bg-amber-400 disabled:opacity-60"
          >
            <KeyRound className="h-4 w-4" />
            {loading ? "Verificando Credenciais..." : "Entrar na Redação"}
          </button>
        </form>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-[11px] text-amber-200/50">
          <ShieldCheck className="h-3.5 w-3.5 text-amber-400/70" />
          Conexão protegida • Acesso monitorado apenas para equipe interna
        </p>
      </div>
    </div>
  );
}
