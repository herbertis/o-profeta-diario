"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Flame, Sparkles, Wand2 } from "lucide-react";
import type { ArticleDTO } from "@/types/newspaper";
import { withBasePath } from "@/lib/assets";

interface MemorialCardProps {
  article: ArticleDTO;
  onSelect: (article: ArticleDTO) => void;
}

const HONORED_LEGENDS = [
  { name: "Alvo Dumbledore", epitaph: "Diretor Eterno de Hogwarts" },
  { name: "Sirius Black", epitaph: "Ordem de Merlim • 1ª Classe" },
  { name: "Severo Snape", epitaph: "O Homem Mais Corajoso" },
  { name: "Remo Lupin & Ninfadora Tonks", epitaph: "Guardiões da Ordem" },
  { name: "Fred Weasley", epitaph: "Alegria Imortal" },
  { name: "Lílian & Tiago Potter", epitaph: "O Amor que Venceu" },
  { name: "Dobby", epitaph: "Um Elfo Livre" },
];

const STARS = [
  { top: "8%", left: "14%", delay: 0, size: 3 },
  { top: "14%", left: "84%", delay: 0.7, size: 2.5 },
  { top: "24%", left: "9%", delay: 1.4, size: 2 },
  { top: "28%", left: "91%", delay: 0.4, size: 3 },
  { top: "48%", left: "7%", delay: 1.9, size: 2.5 },
  { top: "54%", left: "93%", delay: 1.1, size: 2 },
  { top: "74%", left: "12%", delay: 0.3, size: 2.5 },
  { top: "82%", left: "88%", delay: 1.6, size: 3 },
];

export function MemorialCard({ article, onSelect }: MemorialCardProps) {
  const [wandLit, setWandLit] = useState(false);
  const [tributes, setTributes] = useState(1998);
  const [burstKey, setBurstKey] = useState(0);

  const handleRaiseWand = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!wandLit) {
      setWandLit(true);
      setTributes((c) => c + 1);
    }
    setBurstKey((k) => k + 1);
  };

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      onClick={() => onSelect(article)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(article);
        }
      }}
      style={{
        background:
          "linear-gradient(170deg, #1b1729 0%, #13101e 48%, #1e150d 100%)",
      }}
      className="ticket-shimmer group relative cursor-pointer overflow-hidden border-[3px] border-[#d4a13c] p-4 text-[#f5e7c4] shadow-[0_18px_42px_-10px_rgba(14,10,24,0.65)] outline outline-1 -outline-offset-[7px] outline-[#e6bd62]/55"
    >
      {/* Celestial Ambient Glow & Rising Lumos Beam when Tribute is Lit */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: wandLit ? 1 : 0.45,
          background: wandLit
            ? "radial-gradient(ellipse at 50% 24%, rgba(250, 218, 128, 0.34), transparent 60%), radial-gradient(ellipse at 50% 100%, rgba(168, 212, 255, 0.22), transparent 60%)"
            : "radial-gradient(ellipse at 50% 22%, rgba(212, 161, 60, 0.22), transparent 58%)",
        }}
      />

      {/* Twinkling Enchanted Ceiling Stars */}
      {STARS.map((star, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.8, 1.35, 0.8] }}
          transition={{
            duration: 2.8 + (idx % 3),
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
          className="pointer-events-none absolute rounded-full bg-amber-200 shadow-[0_0_8px_rgba(255,224,130,0.95)]"
        />
      ))}

      {/* Wand Tribute Light Burst Animation */}
      <AnimatePresence>
        {burstKey > 0 && (
          <motion.div
            key={burstKey}
            aria-hidden="true"
            initial={{ opacity: 0.9, scale: 0.4, y: 80 }}
            animate={{ opacity: 0, scale: 1.9, y: -140 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-14 left-1/2 z-20 h-32 w-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,244,196,0.9),rgba(196,225,255,0.4)_45%,transparent_72%)] blur-xs"
          />
        )}
      </AnimatePresence>

      {/* Ornate Corner Stars */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2 text-[10px] text-[#f2cb72]"
      >
        ✦
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2 text-[10px] text-[#f2cb72]"
      >
        ✦
      </span>

      {/* Top Ribbon: Memorial Header */}
      <div className="relative z-10 border-b border-[#e6bd62]/40 pb-2.5 text-center">
        <p className="flex items-center justify-center gap-1.5 font-meta text-[9px] font-bold uppercase tracking-[0.26em] text-[#f2cb72]">
          <Sparkles className="h-3 w-3 text-[#f8de93]" />
          In Memoriam • Honra Eterna
          <Sparkles className="h-3 w-3 text-[#f8de93]" />
        </p>
        <h4 className="mt-1 font-masthead text-[1.15rem] font-black uppercase leading-tight tracking-[0.08em] text-[#fff6df]">
          Memorial dos Grandes Nomes
        </h4>
      </div>

      {/* Enchanted Arch Cathedral Portrait Frame */}
      {article.imageUrl && (
        <div className="relative z-10 mx-auto my-4 w-[86%]">
          <div
            className={`relative overflow-hidden rounded-t-full border-2 p-1 transition-all duration-700 ${
              wandLit
                ? "border-[#ffe49a] shadow-[0_0_28px_rgba(250,214,116,0.5)]"
                : "border-[#d4a13c] shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
            }`}
          >
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-t-full bg-black">
              <img
                src={withBasePath(article.imageUrl)}
                alt={article.title}
                className="newspaper-photo photo-enchanted-motion h-full w-full object-cover object-top"
              />
              {/* Soft warm starlight vignette */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_42%,rgba(12,9,20,0.68)_100%)]" />
            </div>
          </div>

          {/* Gilded Order of Merlin Medallion overlapping bottom of arch */}
          <div className="relative -mt-4 flex justify-center">
            <span className="inline-flex items-center gap-1 border border-[#f5d47e] bg-gradient-to-r from-[#8f6218] via-[#d9a841] to-[#8f6218] px-3 py-1 font-meta text-[9px] font-black uppercase tracking-[0.18em] text-[#1a1106] shadow-md">
              <Award className="h-3 w-3" />
              {article.badgeText || "Ordem de Merlim • 1ª Classe"}
            </span>
          </div>
        </div>
      )}

      {/* Featured Hero Story Summary */}
      <div className="relative z-10 mt-3 text-center">
        <h5 className="font-headline text-2xl font-black text-[#fff5dc] transition-colors group-hover:text-[#f5d37d]">
          {article.title}
        </h5>
        <p className="mt-0.5 font-meta text-[10px] uppercase tracking-[0.18em] text-[#e6bd62]/85">
          1959 — 1996 • Almofadinhas
        </p>

        <p className="mt-2.5 text-left text-pretty text-[0.95rem] leading-[1.58] text-[#efe0be]/90 font-body">
          {article.excerpt}
        </p>
      </div>

      {/* Interactive "Raise Your Wand (Lumos)" Tribute Button */}
      <div className="relative z-10 mt-4">
        <button
          type="button"
          onClick={handleRaiseWand}
          className={`flex w-full cursor-pointer items-center justify-center gap-2 border px-3 py-2 font-meta text-[10px] font-bold uppercase tracking-[0.16em] transition-all ${
            wandLit
              ? "border-[#ffe59c] bg-gradient-to-r from-[#b9872b]/40 via-[#f2cb72]/35 to-[#b9872b]/40 text-[#fff8e1] shadow-[0_0_20px_rgba(245,205,105,0.45)]"
              : "border-[#d4a13c]/70 bg-[#d4a13c]/12 text-[#f6dca0] hover:bg-[#d4a13c]/25"
          }`}
        >
          {wandLit ? (
            <>
              <Flame className="h-3.5 w-3.5 text-amber-300" />
              Varinha Erguida • Lumos!
            </>
          ) : (
            <>
              <Wand2 className="h-3.5 w-3.5 text-amber-300" />
              Erguer Varinha em Homenagem
            </>
          )}
        </button>
        <p className="mt-1.5 text-center font-meta text-[9px] uppercase tracking-[0.16em] text-[#d9be86]/80">
          ✦ {tributes.toLocaleString("pt-BR")} bruxos acenderam suas varinhas ✦
        </p>
      </div>

      {/* Commemorative Scroll: Hall of Great Wizarding Names */}
      <div className="relative z-10 mt-4 border-t border-dashed border-[#e6bd62]/45 pt-3.5">
        <p className="mb-2 text-center font-meta text-[9px] font-bold uppercase tracking-[0.22em] text-[#f2cb72]">
          ✦ Eternizados na História ✦
        </p>
        <ul className="space-y-1.5">
          {HONORED_LEGENDS.map((legend) => (
            <li
              key={legend.name}
              className="flex items-baseline justify-between gap-2 border-b border-[#e6bd62]/15 pb-1 text-xs last:border-b-0"
            >
              <span className="font-headline font-bold text-[#fbf0d4]">
                {legend.name}
              </span>
              <span className="text-right font-body text-[11px] italic text-[#d8be89]/85">
                {legend.epitaph}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-3 text-center font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[#f2cb72] underline decoration-dotted underline-offset-4 group-hover:text-white">
          Ler Tributo Completo →
        </div>
      </div>
    </motion.article>
  );
}
