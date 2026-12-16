"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Ticket } from "lucide-react";
import type { ArticleDTO } from "@/types/newspaper";

interface HogwartsTicketCardProps {
  article: ArticleDTO;
  onSelect: (article: ArticleDTO) => void;
}

export function HogwartsTicketCard({
  article,
  onSelect,
}: HogwartsTicketCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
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
          "linear-gradient(165deg, #641118 0%, #440b11 42%, #29070a 100%)",
      }}
      className="ticket-shimmer ticket-foil-border group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden border-[3px] border-[#d4a13c] p-5 text-[#fbf0d4]"
    >
      {/* Subtle vintage damask radial sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 22%, rgba(245, 200, 96, 0.35), transparent 56%), radial-gradient(circle at 50% 88%, rgba(212, 161, 60, 0.2), transparent 50%)",
        }}
      />

      {/* Inner Double Gold Filigree Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#e6bd62]/55"
      />

      {/* Corner Brass Flourishes */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-3.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#f2cb72]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-3.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[#f2cb72]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#f2cb72]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#f2cb72]"
      />

      {/* Authentic Semi-Circular Ticket Notches on Left & Right */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-3.5 top-1/2 z-10 h-7 w-7 -translate-y-1/2 rounded-full border-r-2 border-[#d4a13c] bg-[var(--paper-card)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3.5 top-1/2 z-10 h-7 w-7 -translate-y-1/2 rounded-full border-l-2 border-[#d4a13c] bg-[var(--paper-card)]"
      />

      {/* TOP SECTION: Railway Header & Title */}
      <div className="relative z-10 px-1 pt-1 text-center">
        <div className="flex items-center justify-between border-b border-[#e6bd62]/40 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2cb72] font-meta">
          <span className="flex items-center gap-1">
            <Ticket className="h-3 w-3 text-[#f6d98a]" />
            Plataforma 9¾
          </span>
          <span>1ª Classe</span>
        </div>

        {/* Gilded Promo Ribbon */}
        <div className="mt-3.5 inline-flex items-center gap-1.5 border border-[#f2cb72] bg-gradient-to-r from-[#b88224] via-[#e2b44e] to-[#b88224] px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#210708] shadow-md font-meta">
          <Sparkles className="h-3 w-3" />
          {article.badgeText || "50% OFF • TEMPO LIMITADO"}
        </div>

        <h3 className="mt-3 font-masthead text-[1.55rem] font-black uppercase leading-[1.12] tracking-wide text-[#fff6df] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] transition-colors group-hover:text-[#f7d887]">
          {article.title}
        </h3>

        {article.subtitle && (
          <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#f0cb78]/90 font-meta">
            {article.subtitle}
          </p>
        )}
      </div>

      {/* CENTER SECTION: Perforated Divider + Hogwarts Express Crest & Locomotive */}
      <div className="relative z-10 my-4 flex flex-col items-center">
        <div className="w-full border-t border-dashed border-[#e6bd62]/45" />

        {/* Route Strip */}
        <div className="mt-3 flex w-full items-center justify-between px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#f2cb72] font-meta">
          <span>King&apos;s Cross</span>
          <span className="text-[#f7d887]">✦ ➔ ✦</span>
          <span>Hogsmeade</span>
        </div>

        {/* Gold Medallion Seal */}
        <div className="relative my-3.5 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#f2cb72] bg-gradient-to-b from-[#33080c] to-[#1a0406] shadow-[0_0_24px_rgba(242,203,114,0.28),inset_0_0_18px_rgba(242,203,114,0.25)] transition-transform duration-500 group-hover:scale-105">
          {/* Inner dashed ring */}
          <div className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#f2cb72]/65" />

          {/* Custom Vintage Steam Train SVG */}
          <svg
            viewBox="0 0 64 42"
            aria-hidden="true"
            className="h-10 w-14 text-[#f5d37d] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]"
            fill="currentColor"
          >
            {/* Steam clouds */}
            <circle cx="14" cy="9" r="3.2" opacity="0.6" />
            <circle cx="21" cy="6.5" r="4" opacity="0.75" />
            <circle cx="29" cy="7.5" r="2.8" opacity="0.55" />
            {/* Chimney */}
            <path d="M13 13h6l-1 8h-4l-1-8z" />
            {/* Boiler & Cab */}
            <rect x="11" y="20" width="30" height="11" rx="2" />
            <rect x="37" y="13" width="15" height="18" rx="1.5" />
            <rect x="35" y="11" width="19" height="3" rx="1" />
            {/* Cab window */}
            <rect x="41" y="16" width="7" height="6" rx="1" fill="#2a070b" />
            {/* Front cowcatcher */}
            <polygon points="11,24 5,32 11,32" />
            {/* Wheels */}
            <circle cx="17" cy="34" r="4.2" stroke="#2a070b" strokeWidth="1.5" />
            <circle cx="28" cy="34" r="4.2" stroke="#2a070b" strokeWidth="1.5" />
            <circle cx="43" cy="34" r="5" stroke="#2a070b" strokeWidth="1.5" />
            {/* Rail */}
            <rect x="4" y="39" width="56" height="2" rx="1" opacity="0.85" />
          </svg>

          <span className="mt-0.5 font-masthead text-sm font-black tracking-[0.14em] text-[#fff2cd]">
            9¾
          </span>
          <span className="text-[8px] font-bold uppercase tracking-[0.26em] text-[#e6bd62] font-meta">
            Express
          </span>
        </div>

        <div className="w-full border-b border-dashed border-[#e6bd62]/45" />
      </div>

      {/* BOTTOM SECTION: Readable Copy, Serial & CTA */}
      <div className="relative z-10 px-1 pb-1 text-center">
        <p className="line-clamp-3 text-sm leading-relaxed text-[#f7e9c6] font-body">
          {article.excerpt}
        </p>

        <p className="mt-2.5 font-mono text-[10px] tracking-[0.22em] text-[#e6bd62]/80">
          BILHETE Nº 0975 • VÁLIDO NOVA ERA
        </p>

        <div className="mt-3 border border-[#f2cb72]/70 bg-[#f2cb72]/15 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#fff4d6] transition-colors group-hover:bg-[#f2cb72] group-hover:text-[#230608] font-meta">
          ✦ Ver Regras do Bilhete ✦
        </div>
      </div>
    </motion.article>
  );
}
