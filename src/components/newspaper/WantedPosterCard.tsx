"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import type { ArticleDTO } from "@/types/newspaper";
import { withBasePath } from "@/lib/assets";

interface WantedPosterCardProps {
  article: ArticleDTO;
  onSelect: (article: ArticleDTO) => void;
}

export function WantedPosterCard({ article, onSelect }: WantedPosterCardProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.35 }}
      onClick={() => onSelect(article)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(article);
        }
      }}
      className="group relative mt-6 cursor-pointer overflow-hidden border-[3px] border-[var(--rule)] bg-[#14100d] p-3.5 text-[#f0dfc0] shadow-xl outline outline-1 -outline-offset-[7px] outline-[#c8a258]/60"
    >
      {/* Top Archival Ministry Header */}
      <div className="border-b-2 border-[#c8a258]/50 pb-2.5 text-center">
        <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-400 font-meta">
          <ShieldAlert className="h-3 w-3 text-red-400" />
          Arquivo do Ministério
          <ShieldAlert className="h-3 w-3 text-red-400" />
        </div>
        <h4 className="mt-1 font-masthead text-xl font-black leading-tight tracking-[0.12em] text-[#f6e8cb]">
          {article.title}
        </h4>
      </div>

      {/* Animated Archival Portrait with Rotating Runes Ring */}
      <div className="relative my-3 overflow-hidden border-2 border-[#c8a258]/60 bg-black">
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          {article.imageUrl && (
            <img
              src={withBasePath(article.imageUrl)}
              alt={article.title}
              className="newspaper-photo h-full w-full object-cover object-top"
            />
          )}

          {/* Subtle mystical rune circle overlay */}
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="animate-spin-slow pointer-events-none absolute -right-12 -top-12 h-36 w-36 text-amber-300/20"
          >
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle
              cx="100"
              cy="100"
              r="68"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>

          {/* Distressed Post-War Closure Stamp */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 w-[88%] -translate-x-1/2 -rotate-5 border-2 border-red-500/85 bg-[#2a0709]/90 px-2.5 py-1 text-center text-[10px] font-black uppercase leading-snug tracking-[0.18em] text-red-100 shadow-lg font-meta">
            {article.badgeText || "DERROTADA EM COMBATE • ENCERRADO"}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="border-t border-[#c8a258]/40 pt-2.5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-200 font-meta">
          {article.subtitle || "Registro Selado da Batalha de Hogwarts"}
        </p>
        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-amber-100/80 font-body">
          {article.excerpt}
        </p>
        <span className="mt-2.5 inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300 underline decoration-dotted underline-offset-4 group-hover:text-white font-meta">
          Abrir Dossiê Histórico →
        </span>
      </div>
    </motion.article>
  );
}
