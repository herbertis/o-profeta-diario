"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Feather,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";

interface SubscribeModalProps {
  open: boolean;
  initialHouse?: string;
  onClose: () => void;
  onSuccess?: (newCountDelta: number, chosenHouseName: string) => void;
}

const HOUSES = [
  {
    name: "Grifinória",
    activeStyle: "border-[#d4a13c] bg-[#6b0f16] text-[#ffe9ad]",
    crest: "🦁",
  },
  {
    name: "Sonserina",
    activeStyle: "border-[#b8c9d4] bg-[#0f4b34] text-[#e3f2f9]",
    crest: "🐍",
  },
  {
    name: "Corvinal",
    activeStyle: "border-[#cc9754] bg-[#173263] text-[#f8dcb0]",
    crest: "🦅",
  },
  {
    name: "Lufa-Lufa",
    activeStyle: "border-[#ecc143] bg-[#3f2f0a] text-[#ffe796]",
    crest: "🦡",
  },
  {
    name: "Visitante / Sem Casa",
    activeStyle: "border-[#8c1919] bg-[#1a130e] text-amber-200",
    crest: "✨",
  },
] as const;

export function SubscribeModal({
  open,
  initialHouse,
  onClose,
  onSuccess,
}: SubscribeModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [house, setHouse] = useState<string>(initialHouse || "Grifinória");
  const [owlDeliveryTime, setOwlDeliveryTime] = useState<string>("Amanhecer");
  const [frequency, setFrequency] = useState<string>("DIARIO");

  useEffect(() => {
    if (open && initialHouse) {
      setHouse(initialHouse);
    }
  }, [open, initialHouse]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    certificateCode: string;
    name: string;
    house: string;
    owlDeliveryTime: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      // Static build (GitHub Pages) seals subscription gracefully client-side
      if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
        await new Promise((r) => setTimeout(r, 450));
        const randomCode = Math.floor(1000 + Math.random() * 9000);
        const certificateCode = `PD-${new Date().getFullYear()}-${randomCode}`;
        const existingRaw = localStorage.getItem("profeta_static_subscriber");
        const already = Boolean(existingRaw);
        localStorage.setItem(
          "profeta_static_subscriber",
          JSON.stringify({ name, email, house, owlDeliveryTime, frequency, certificateCode })
        );
        setResult({
          certificateCode,
          name,
          house,
          owlDeliveryTime,
          message:
            "Coruja despachada! Sua assinatura encantada foi selada oficialmente.",
        });
        onSuccess?.(already ? 0 : 1, house);
        return;
      }

      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          house,
          owlDeliveryTime,
          frequency,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Não foi possível enviar a coruja.");
        setSubmitting(false);
        return;
      }

      setResult({
        certificateCode: data.subscriber.certificateCode,
        name: data.subscriber.name,
        house: data.subscriber.house,
        owlDeliveryTime: data.subscriber.owlDeliveryTime,
        message: data.message,
      });

      onSuccess?.(data.alreadySubscribed ? 0 : 1, data.subscriber.house);
    } catch {
      setError("A coruja encontrou uma tempestade mágica. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setError(null);
    setResult(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="subscribe-modal-title"
        >
          {/* Candlelit dark backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          {/* Parchment Envelope Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 26, rotateX: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto border-[3px] border-[#8b6324] bg-[#f4e8cd] text-[#1a130e] shadow-[0_30px_90px_rgba(0,0,0,0.75)] outline outline-1 -outline-offset-[8px] outline-[#8b6324]/50"
          >
            {/* Ornamental Envelope Top Flap Strip */}
            <div className="relative border-b-2 border-[#8b6324]/60 bg-gradient-to-b from-[#e4cfa2] to-[#f4e8cd] px-6 pb-5 pt-7 text-center">
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Fechar modal"
                className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#8b6324]/40 text-[#4a3724] transition-colors hover:bg-[#1a130e] hover:text-amber-100"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Floating Wax Seal Crest */}
              <motion.div
                initial={{ scale: 0.6, rotate: -18 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 280 }}
                className="wax-seal mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-300/60 text-amber-100"
              >
                <Feather className="h-6 w-6" />
              </motion.div>

              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#8c1919] font-meta">
                ✦ Serviço Oficial do Correio Coruja ✦
              </p>
              <h2
                id="subscribe-modal-title"
                className="mt-1 font-masthead text-2xl font-black text-[#1a130e] sm:text-3xl"
              >
                Assine O Profeta Diário
              </h2>
              <p className="mx-auto mt-1 max-w-md text-sm italic text-[#4c3b29] font-body">
                Receba sempre as edições atualizadas, notícias exclusivas do
                Ministério e edições extras diretamente na sua caixa de entrada.
              </p>
            </div>

            {/* Body */}
            <div className="p-6 sm:px-8">
              {result ? (
                /* Official Stamped Certificate State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="relative border-2 border-dashed border-[#8b6324] bg-[#fbf3df] p-6 shadow-inner">
                    <motion.div
                      initial={{ scale: 2.2, opacity: 0, rotate: -25 }}
                      animate={{ scale: 1, opacity: 1, rotate: -8 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      className="wax-seal mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-amber-200/70 text-amber-100"
                    >
                      <CheckCircle2 className="h-8 w-8" />
                    </motion.div>

                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8c1919] font-meta">
                      Certificado de Assinatura Selado
                    </p>
                    <h3 className="mt-1 font-headline text-2xl font-bold text-[#1a130e]">
                      Bem-vindo(a), {result.name}!
                    </h3>
                    <p className="mt-2 text-base text-[#3d2f21] font-body">
                      {result.message}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#8b6324]/35 py-3 text-left text-xs font-meta">
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest text-[#7a6345]">
                          Selo de Registro
                        </span>
                        <span className="font-bold text-[#8c1919]">
                          {result.certificateCode}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest text-[#7a6345]">
                          Casa / Entrega
                        </span>
                        <span className="font-bold text-[#1a130e]">
                          {result.house} • {result.owlDeliveryTime}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs italic text-[#5e4b37] font-body">
                      “Nenhuma coruja falha quando carrega a edição matutina de O
                      Profeta Diário.”
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-6 w-full cursor-pointer border-2 border-[#1a130e] bg-[#1a130e] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-100 transition-colors hover:bg-[#352618] font-meta"
                  >
                    Voltar à Leitura do Jornal
                  </button>
                </motion.div>
              ) : (
                /* Subscription Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="border border-red-800/60 bg-red-900/10 px-3.5 py-2.5 text-sm font-medium text-red-900 font-body">
                      ⚠️ {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4c3b29] font-meta">
                        <User className="h-3.5 w-3.5 text-[#8b6324]" />
                        Nome do Bruxo(a)
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Hermione Granger"
                        className="w-full border border-[#8b6324]/60 bg-[#fbf5e6] px-3 py-2.5 text-base text-[#1a130e] placeholder:text-[#9c8668] focus:border-[#8c1919] focus:outline-none font-body"
                      />
                    </div>

                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4c3b29] font-meta">
                        <Mail className="h-3.5 w-3.5 text-[#8b6324]" />
                        E-mail para a Coruja
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@hogwarts.com"
                        className="w-full border border-[#8b6324]/60 bg-[#fbf5e6] px-3 py-2.5 text-base text-[#1a130e] placeholder:text-[#9c8668] focus:border-[#8c1919] focus:outline-none font-body"
                      />
                    </div>
                  </div>

                  {/* Hogwarts House Selector */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4c3b29] font-meta">
                      <Sparkles className="h-3.5 w-3.5 text-[#8b6324]" />
                      Sua Casa em Hogwarts
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {HOUSES.map((h) => {
                        const active = house === h.name;
                        return (
                          <button
                            key={h.name}
                            type="button"
                            onClick={() => setHouse(h.name)}
                            className={`flex cursor-pointer items-center justify-center gap-1.5 border-2 px-2.5 py-2 text-xs font-semibold transition-all font-meta ${
                              active
                                ? `${h.activeStyle} shadow-md`
                                : "border-[#8b6324]/45 bg-[#fbf5e6] text-[#3a2c1e] hover:border-[#8b6324]"
                            }`}
                          >
                            <span>{h.crest}</span>
                            <span className="truncate">{h.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Delivery Time & Frequency */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4c3b29] font-meta">
                        <Clock className="h-3.5 w-3.5 text-[#8b6324]" />
                        Horário da Coruja
                      </label>
                      <select
                        value={owlDeliveryTime}
                        onChange={(e) => setOwlDeliveryTime(e.target.value)}
                        className="w-full cursor-pointer border border-[#8b6324]/60 bg-[#fbf5e6] px-3 py-2.5 text-sm text-[#1a130e] focus:border-[#8c1919] focus:outline-none font-body"
                      >
                        <option value="Amanhecer">
                          Amanhecer (Café no Salão Principal)
                        </option>
                        <option value="Meio-dia">
                          Meio-dia (Coruja Expressa)
                        </option>
                        <option value="Crepúsculo">
                          Crepúsculo (Edição Noturna)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4c3b29] font-meta">
                        <Feather className="h-3.5 w-3.5 text-[#8b6324]" />
                        Frequência de Envio
                      </label>
                      <select
                        value={frequency}
                        onChange={(e) => setFrequency(e.target.value)}
                        className="w-full cursor-pointer border border-[#8b6324]/60 bg-[#fbf5e6] px-3 py-2.5 text-sm text-[#1a130e] focus:border-[#8c1919] focus:outline-none font-body"
                      >
                        <option value="DIARIO">
                          Todas as Edições Atualizadas
                        </option>
                        <option value="SEMANAL">
                          Resumo Semanal do Beco Diagonal
                        </option>
                        <option value="EDICAO_EXTRA">
                          Apenas Edições Extras Urgentes
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Wax Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="wax-seal mt-2 flex w-full cursor-pointer items-center justify-center gap-2 border border-amber-300/60 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-amber-100 transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 font-meta"
                  >
                    <Feather className="h-4 w-4" />
                    {submitting
                      ? "Selando Pergaminho e Chamando Coruja..."
                      : "Selar Assinatura Gratuita"}
                  </button>

                  <p className="flex flex-wrap items-center justify-center gap-1.5 pt-1 text-center text-xs text-[#69533b] font-body">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#8b6324]" />
                    <span>
                      Assinatura gratuita • Sem spam • Veja nossa{" "}
                      <Link
                        href="/privacidade"
                        onClick={resetAndClose}
                        className="font-semibold text-[#8c1919] underline decoration-dotted underline-offset-2 hover:text-[#1a130e]"
                      >
                        Política de Privacidade
                      </Link>
                    </span>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
