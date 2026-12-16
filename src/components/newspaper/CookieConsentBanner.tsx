"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, Settings2, ShieldCheck } from "lucide-react";

export interface CookiePreferences {
  essential: true;
  preferences: boolean;
  decidedAt: string;
}

interface CookieConsentBannerProps {
  visible: boolean;
  initialPreferences?: boolean;
  onSave: (prefs: CookiePreferences) => void;
}

export function CookieConsentBanner({
  visible,
  initialPreferences = true,
  onSave,
}: CookieConsentBannerProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [allowPreferences, setAllowPreferences] = useState(initialPreferences);

  const commit = (prefsEnabled: boolean) => {
    const payload: CookiePreferences = {
      essential: true,
      preferences: prefsEnabled,
      decidedAt: new Date().toISOString(),
    };
    onSave(payload);
    setShowSettings(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          role="region"
          aria-label="Aviso de Cookies e Privacidade"
          className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-4xl border-2 border-[#c8a258] bg-[#18120e]/97 p-4 text-[#f4e6c8] shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-sm sm:bottom-5 sm:p-5"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-400/50 bg-amber-500/15 text-amber-300">
                <Cookie className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-meta text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                  Cookies & Feitiços de Navegação
                </h3>
                <p className="mt-1 text-sm leading-snug text-amber-100/85 font-body">
                  Utilizamos cookies essenciais para o funcionamento do jornal e
                  cookies de preferência para lembrar seu modo{" "}
                  <strong>Lumos/Nox</strong> e efeitos da varinha. Consulte
                  nossa{" "}
                  <Link
                    href="/privacidade"
                    className="font-semibold text-amber-300 underline decoration-dotted underline-offset-4 hover:text-amber-100"
                  >
                    Política de Privacidade
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowSettings((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-amber-400/40 px-3 py-2 font-meta text-[10px] font-bold uppercase tracking-[0.14em] text-amber-200 transition-colors hover:bg-amber-500/15"
              >
                <Settings2 className="h-3.5 w-3.5" />
                Configurar
              </button>

              <button
                type="button"
                onClick={() => commit(false)}
                className="cursor-pointer border border-amber-400/40 px-3 py-2 font-meta text-[10px] font-bold uppercase tracking-[0.14em] text-amber-100 transition-colors hover:bg-amber-500/15"
              >
                Apenas Essenciais
              </button>

              <button
                type="button"
                onClick={() => commit(true)}
                className="cursor-pointer bg-amber-500 px-4 py-2 font-meta text-[10px] font-black uppercase tracking-[0.16em] text-[#17100a] transition-colors hover:bg-amber-400"
              >
                Aceitar Todos
              </button>
            </div>
          </div>

          {/* Expandable Preferences Panel */}
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-3 border-t border-amber-500/25 pt-4 text-xs">
                  <div className="flex items-start justify-between gap-4 border border-amber-500/20 bg-[#120d0a] p-3">
                    <div>
                      <p className="flex items-center gap-1.5 font-meta text-[11px] font-bold uppercase tracking-wider text-amber-200">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                        Cookies Estritamente Necessários
                      </p>
                      <p className="mt-0.5 text-amber-100/70 font-body text-sm">
                        Mantêm a segurança, a sessão autenticada da redação e o
                        registro da sua escolha de cookies. Sempre ativos.
                      </p>
                    </div>
                    <span className="shrink-0 rounded-xs bg-emerald-500/20 px-2 py-0.5 font-meta text-[10px] font-bold uppercase text-emerald-300">
                      Sempre Ativo
                    </span>
                  </div>

                  <label className="flex cursor-pointer items-start justify-between gap-4 border border-amber-500/20 bg-[#120d0a] p-3">
                    <div>
                      <p className="font-meta text-[11px] font-bold uppercase tracking-wider text-amber-200">
                        Cookies de Preferência Mágica
                      </p>
                      <p className="mt-0.5 text-amber-100/70 font-body text-sm">
                        Lembram se você prefere o jornal no modo Lumos ou Nox e
                        se a Varinha Lumos deve ficar acesa.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={allowPreferences}
                      onChange={(e) => setAllowPreferences(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-amber-500"
                    />
                  </label>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => commit(allowPreferences)}
                      className="cursor-pointer bg-amber-500 px-4 py-2 font-meta text-[10px] font-black uppercase tracking-[0.16em] text-[#17100a] hover:bg-amber-400"
                    >
                      Salvar Minhas Preferências
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
