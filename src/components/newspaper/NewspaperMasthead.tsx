"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Feather,
  Flame,
  Mail,
  Moon,
  ScrollText,
  Sparkles,
  Sun,
  Wand2,
} from "lucide-react";
import type { EditionDTO } from "@/types/newspaper";
import { withBasePath } from "@/lib/assets";

interface NewspaperMastheadProps {
  edition: EditionDTO;
  editions: Pick<EditionDTO, "id" | "number" | "title" | "dateLabel">[];
  subscriberCount: number;
  isNox: boolean;
  wandEnabled: boolean;
  onToggleNox: () => void;
  onToggleWand: () => void;
  onOpenSubscribe: () => void;
  onSelectEdition: (editionId: string) => void;
}

export function NewspaperMasthead({
  edition,
  editions,
  subscriberCount,
  isNox,
  wandEnabled,
  onToggleNox,
  onToggleWand,
  onOpenSubscribe,
  onSelectEdition,
}: NewspaperMastheadProps) {
  const ticker = edition.tickerText || "BOLETIM DO MINISTÉRIO DA MAGIA";

  return (
    <header className="relative">
      {/* Breaking Magical Ticker */}
      <div className="overflow-hidden border-b-2 border-[var(--rule)] bg-[#17110c] py-1.5 text-[#f2dfb8]">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-xs tracking-[0.14em] font-meta uppercase">
          <span className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-xs bg-red-800 px-2 py-0.5 text-[10px] font-bold text-amber-100">
              <Flame className="h-3 w-3 text-amber-300" /> CORUJA URGENTE
            </span>
            <span>{ticker}</span>
          </span>
          <span className="flex items-center gap-2" aria-hidden="true">
            <span className="inline-flex items-center gap-1 rounded-xs bg-red-800 px-2 py-0.5 text-[10px] font-bold text-amber-100">
              <Flame className="h-3 w-3 text-amber-300" /> CORUJA URGENTE
            </span>
            <span>{ticker}</span>
          </span>
        </div>
      </div>

      {/* Interactive Utility Bar */}
      <div className="border-b border-[var(--rule-soft)] bg-[var(--paper-surface)]/80 px-3 py-2 backdrop-blur-xs sm:px-6">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2">
          {/* Left: Edition Switcher & Live Subscribers */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-meta">
            {editions.length > 1 ? (
              <label className="flex items-center gap-1.5">
                <ScrollText className="h-3.5 w-3.5 text-[var(--gold)]" />
                <span className="sr-only">Escolher edição</span>
                <select
                  value={edition.id}
                  onChange={(e) => onSelectEdition(e.target.value)}
                  className="cursor-pointer border border-[var(--rule-soft)] bg-[var(--paper-card)] px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)] focus:border-[var(--gold)] focus:outline-none"
                >
                  {editions.map((ed) => (
                    <option key={ed.id} value={ed.id}>
                      Edição {ed.number} — {ed.dateLabel}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" />
                Beco Diagonal • Londres
              </span>
            )}

            <span className="hidden text-[var(--rule-soft)] sm:inline">|</span>

            <span className="hidden items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] sm:inline-flex">
              <Mail className="h-3 w-3 text-[var(--gold)]" />
              {subscriberCount.toLocaleString("pt-BR")} bruxos assinantes
            </span>
          </div>

          {/* Right: Magic Controls + Subscribe */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onToggleWand}
              title={
                wandEnabled
                  ? "Desativar feitiço Lumos na varinha"
                  : "Ativar feitiço Lumos no cursor"
              }
              className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-all font-meta ${
                wandEnabled
                  ? "border-[var(--gold)] bg-[var(--gold)]/20 text-[var(--ink)] shadow-[0_0_12px_rgba(212,161,60,0.35)]"
                  : "border-[var(--rule-soft)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--rule)] hover:text-[var(--ink)]"
              }`}
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Varinha</span>
            </button>

            <button
              type="button"
              onClick={onToggleNox}
              title={
                isNox
                  ? "Feitiço Lumos (Modo Pergaminho Dia)"
                  : "Feitiço Nox (Modo Noite à Luz de Velas)"
              }
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--rule-soft)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)] transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold)]/10 font-meta"
            >
              {isNox ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span>Lumos</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--gold)]" />
                  <span>Nox</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenSubscribe}
              className="wax-seal inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-amber-300/50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-100 transition-transform hover:scale-[1.03] active:scale-[0.98] font-meta"
            >
              <Feather className="h-3.5 w-3.5 text-amber-200" />
              <span>Assinar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grand Broadsheet Masthead */}
      <div className="px-4 pb-4 pt-6 sm:px-8 sm:pt-8">
        {/* Top ornamental motto */}
        <div className="mb-3 flex items-center justify-center gap-3 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--ink-muted)] sm:text-xs font-meta">
          <span className="hidden h-px flex-1 bg-[var(--rule-soft)] sm:block" />
          <span>✦ A Voz Oficial do Mundo Bruxo Desde 1743 ✦</span>
          <span className="hidden h-px flex-1 bg-[var(--rule-soft)] sm:block" />
        </div>

        {/* Main Title with Flanking Enchanted Emblems */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8"
        >
          <img
            src={withBasePath("/media/icon-harry-potter.webp")}
            alt="Brasão Mágico"
            className={`hidden h-14 w-14 object-contain transition-all duration-500 sm:block md:h-20 md:w-20 ${
              isNox ? "invert sepia brightness-90" : "sepia-[0.4] contrast-125"
            }`}
          />

          <div className="text-center">
            <h1 className="font-masthead text-[2.35rem] font-black leading-[0.96] tracking-[0.04em] text-[var(--ink)] sm:text-6xl md:text-7xl lg:text-[5.2rem]">
              O Profeta Diário
            </h1>
            <p className="mt-1.5 text-xs italic tracking-wide text-[var(--ink-muted)] sm:text-sm font-body">
              “Notícias que se movem na velocidade de uma Coruja-das-Torres — Impresso no Beco Diagonal”
            </p>
          </div>

          <img
            src={withBasePath("/media/icon-harry-potter.webp")}
            alt="Brasão Mágico Espelhado"
            className={`hidden h-14 w-14 -scale-x-100 object-contain transition-all duration-500 sm:block md:h-20 md:w-20 ${
              isNox ? "invert sepia brightness-90" : "sepia-[0.4] contrast-125"
            }`}
          />
        </motion.div>

        {/* Classic Double-Ruled Dateline Bar */}
        <div className="double-rule-y mt-5">
          <div className="double-rule-y-inner grid grid-cols-2 divide-y divide-[var(--rule-soft)] text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] sm:grid-cols-4 sm:divide-x sm:divide-y-0 font-meta">
            <div className="px-2 py-2">
              <span className="text-[var(--ink-muted)]">Edição </span>
              <span className="font-bold">{edition.number}</span>
            </div>
            <div className="px-2 py-2 font-bold">{edition.dateLabel}</div>
            <div className="px-2 py-2 text-[var(--ink-soft)]">
              {edition.weatherLabel}
            </div>
            <div className="px-2 py-2">
              <span className="text-[var(--ink-muted)]">Preço: </span>
              <span className="font-bold text-[var(--gold)]">
                {edition.priceLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
