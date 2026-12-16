"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Crown,
  Feather,
  Shield,
  Sparkles,
  Trophy,
  Wand2,
} from "lucide-react";
import {
  HOGWARTS_HOUSE_THEMES,
  HOUSE_LIST,
  type HouseKey,
} from "@/lib/houses";
import type { ArticleDTO } from "@/types/newspaper";

interface HogwartsHouseHubProps {
  selectedHouse: HouseKey;
  registeredHouse: HouseKey | null;
  houseArticles: ArticleDTO[];
  onSelectHouse: (house: HouseKey) => void;
  onSelectArticle: (article: ArticleDTO) => void;
  onOpenSubscribe: (preselectedHouseName?: string) => void;
}

export function HogwartsHouseHub({
  selectedHouse,
  registeredHouse,
  houseArticles,
  onSelectHouse,
  onSelectArticle,
  onOpenSubscribe,
}: HogwartsHouseHubProps) {
  const [sorting, setSorting] = useState(false);
  const theme = HOGWARTS_HOUSE_THEMES[selectedHouse];

  const filteredArticles = houseArticles.filter(
    (a) => a.category.toUpperCase() === selectedHouse
  );

  const handleSortingHat = () => {
    if (sorting) return;
    setSorting(true);
    const keys: HouseKey[] = [
      "GRIFINORIA",
      "SONSERINA",
      "CORVINAL",
      "LUFA_LUFA",
    ];
    let step = 0;
    const interval = setInterval(() => {
      onSelectHouse(keys[step % keys.length]);
      step++;
      if (step >= 8) {
        clearInterval(interval);
        const finalKey = keys[Math.floor(Math.random() * keys.length)];
        onSelectHouse(finalKey);
        setSorting(false);
      }
    }, 115);
  };

  return (
    <section
      id="casas-hogwarts"
      className="border-b-2 border-[var(--rule)] pb-7"
    >
      {/* Section Editorial Header */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 font-meta text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--gold)]">
            <Shield className="h-3.5 w-3.5" />
            Caderno Especial • As Quatro Casas de Hogwarts
          </p>
          <h3 className="mt-1 font-headline text-2xl font-black italic leading-tight text-[var(--ink)] sm:text-3xl">
            Boletim das Salas Comunais & Taça das Casas
          </h3>
        </div>

        <button
          type="button"
          onClick={handleSortingHat}
          disabled={sorting}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 border border-[var(--rule)] bg-[var(--ink)] px-3.5 py-2 font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--paper-card)] transition-transform hover:scale-[1.02] disabled:opacity-70"
        >
          <Wand2 className={`h-3.5 w-3.5 text-amber-300 ${sorting ? "animate-spin" : ""}`} />
          {sorting ? "Chapéu Seletor decidindo..." : "🎩 Chapéu Seletor"}
        </button>
      </div>

      {/* 4 Interactive House Selector Crests */}
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {HOUSE_LIST.map((h) => {
          const isActive = h.key === selectedHouse;
          const isRegistered = h.key === registeredHouse;
          return (
            <button
              key={h.key}
              type="button"
              onClick={() => onSelectHouse(h.key)}
              style={
                isActive
                  ? {
                      background: h.gradient,
                      borderColor: h.borderColor,
                      boxShadow: `0 8px 22px -6px ${h.glowColor}`,
                    }
                  : undefined
              }
              className={`group relative flex cursor-pointer items-center justify-between border-2 px-3 py-2.5 text-left transition-all ${
                isActive
                  ? "text-white"
                  : "border-[var(--rule-soft)] bg-[var(--paper-surface)]/75 text-[var(--ink)] hover:border-[var(--rule)]"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xl leading-none">{h.crest}</span>
                <div className="min-w-0">
                  <span className="block truncate font-meta text-xs font-bold uppercase tracking-wider">
                    {h.name}
                  </span>
                  <span
                    className={`block truncate font-body text-[11px] italic ${
                      isActive ? "text-white/80" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {h.points} pts
                  </span>
                </div>
              </div>

              {isRegistered && (
                <span
                  title="Sua Casa cadastrada no Correio Coruja"
                  className="shrink-0 text-amber-300"
                >
                  <Crown className="h-3.5 w-3.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Dynamic Selected House Gazette Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={theme.key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: theme.gradient,
            borderColor: theme.borderColor,
            boxShadow: `0 18px 42px -12px ${theme.glowColor}, inset 0 0 60px rgba(0,0,0,0.35)`,
          }}
          className="relative overflow-hidden border-[3px] p-5 text-[#f7eed8] sm:p-6"
        >
          {/* Subtle Inner Gilded Frame */}
          <div
            aria-hidden="true"
            style={{ borderColor: `${theme.borderColor}66` }}
            className="pointer-events-none absolute inset-2 border"
          />

          {/* Radial Ambient House Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 18% 12%, ${theme.glowColor}, transparent 55%)`,
            }}
          />

          {/* Top House Banner */}
          <div
            style={{ borderColor: `${theme.borderColor}50` }}
            className="relative z-10 flex flex-col gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div
                style={{
                  borderColor: theme.borderColor,
                  backgroundColor: "rgba(0,0,0,0.35)",
                }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 text-3xl shadow-lg"
              >
                {theme.crest}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{
                      color: theme.accentText,
                      backgroundColor: theme.badgeBg,
                      borderColor: `${theme.borderColor}80`,
                    }}
                    className="inline-flex items-center gap-1 border px-2 py-0.5 font-meta text-[9px] font-bold uppercase tracking-[0.2em]"
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    {theme.commonRoom}
                  </span>

                  {registeredHouse === theme.key && (
                    <span className="inline-flex items-center gap-1 bg-amber-400/20 px-2 py-0.5 font-meta text-[9px] font-bold uppercase tracking-[0.16em] text-amber-200">
                      <Crown className="h-2.5 w-2.5" /> Sua Casa no Correio Coruja
                    </span>
                  )}
                </div>

                <h4 className="mt-1 font-masthead text-2xl font-black tracking-wide text-white sm:text-3xl">
                  Boletim da {theme.name}
                </h4>
                <p
                  style={{ color: theme.accentText }}
                  className="font-body text-sm italic"
                >
                  “{theme.motto}” — Fundador(a): {theme.founder}
                </p>
              </div>
            </div>

            {/* Subscribe CTA tailored to Selected House */}
            <button
              type="button"
              onClick={() => onOpenSubscribe(theme.name)}
              style={{
                borderColor: theme.borderColor,
                color: theme.accentText,
              }}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 border bg-black/35 px-3.5 py-2 font-meta text-[10px] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-white/15"
            >
              <Feather className="h-3.5 w-3.5" />
              Receber notícias da {theme.name}
            </button>
          </div>

          {/* House Cup Mini Hourglass Scoreboard */}
          <div
            style={{ borderColor: `${theme.borderColor}35` }}
            className="relative z-10 mt-4 grid grid-cols-2 gap-3 border-b pb-4 sm:grid-cols-4"
          >
            {HOUSE_LIST.map((h) => {
              const pct = Math.min(100, Math.round((h.points / 520) * 100));
              const active = h.key === theme.key;
              return (
                <div
                  key={h.key}
                  className={`rounded-xs px-2.5 py-1.5 ${
                    active ? "bg-black/35 ring-1 ring-white/25" : "bg-black/15 opacity-75"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-meta uppercase tracking-wider">
                    <span className="flex items-center gap-1 font-bold text-white">
                      <Trophy
                        className="h-2.5 w-2.5"
                        style={{ color: h.borderColor }}
                      />
                      {h.name}
                    </span>
                    <span style={{ color: h.accentText }} className="font-bold">
                      {h.points}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/50">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                      style={{ backgroundColor: h.borderColor }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* House News Cards */}
          <div className="relative z-10 mt-5">
            {filteredArticles.length === 0 ? (
              <div className="border border-dashed border-white/25 bg-black/20 p-6 text-center font-body text-base italic text-white/80">
                Em breve o Correio Coruja trará novas notícias diretamente da
                sala comunal da {theme.name}.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredArticles.map((art) => (
                  <article
                    key={art.id}
                    onClick={() => onSelectArticle(art)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectArticle(art);
                      }
                    }}
                    style={{ borderColor: `${theme.borderColor}55` }}
                    className="group flex cursor-pointer flex-col justify-between border bg-black/30 p-4 transition-all hover:bg-black/45"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] font-meta uppercase tracking-[0.16em]">
                        <span
                          style={{ color: theme.accentText }}
                          className="font-bold"
                        >
                          ✦ {art.badgeText || theme.name}
                        </span>
                        <span className="text-white/60">{art.author}</span>
                      </div>

                      <h5 className="mt-1.5 font-headline text-xl font-bold leading-snug text-white transition-colors group-hover:underline">
                        {art.title}
                      </h5>

                      {art.subtitle && (
                        <p
                          style={{ color: theme.accentText }}
                          className="mt-1 font-body text-sm italic opacity-90"
                        >
                          {art.subtitle}
                        </p>
                      )}

                      <p className="mt-2 text-left text-pretty font-body text-[0.98rem] leading-[1.58] text-white/85">
                        {art.excerpt}
                      </p>
                    </div>

                    <div
                      style={{ color: theme.accentText }}
                      className="mt-3.5 inline-flex items-center gap-1.5 font-meta text-[10px] font-bold uppercase tracking-[0.18em] group-hover:text-white"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Ler notícia completa da {theme.name} →
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
