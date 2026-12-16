"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather, Share2, Sparkles, X } from "lucide-react";
import type { ArticleDTO } from "@/types/newspaper";
import { AnimatedPhotoFrame } from "./AnimatedPhotoFrame";

interface ArticleReaderModalProps {
  article: ArticleDTO | null;
  editionNumber: string;
  dateLabel: string;
  onClose: () => void;
  onOpenSubscribe: () => void;
  onShare?: (article: ArticleDTO) => void;
}

export function ArticleReaderModal({
  article,
  editionNumber,
  dateLabel,
  onClose,
  onOpenSubscribe,
  onShare,
}: ArticleReaderModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [article, onClose]);

  const paragraphs = article
    ? article.content
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-article-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.article
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="broadsheet-page relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto border-2 border-[var(--rule)] p-5 text-[var(--ink)] sm:p-9"
          >
            {/* Sticky Header Bar */}
            <div className="mb-5 flex items-center justify-between border-b-2 border-[var(--rule)] pb-3">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)] font-meta">
                <span>O Profeta Diário</span>
                <span>•</span>
                <span>Edição {editionNumber}</span>
                {article.badgeText && (
                  <span className="border border-[var(--gold)] bg-[var(--gold)]/15 px-2 py-0.5 text-[10px] text-[var(--gold)]">
                    {article.badgeText}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onShare?.(article)}
                  title="Compartilhar matéria"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--rule-soft)] text-[var(--ink)] transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold)]/15"
                >
                  <Share2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar leitura"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--rule)] bg-[var(--ink)] text-[var(--paper-card)] transition-opacity hover:opacity-85"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Article Headline */}
            <header className="mb-6">
              <h2
                id="reader-article-title"
                className="font-headline text-3xl font-black leading-tight text-[var(--ink)] sm:text-4xl"
              >
                {article.title}
              </h2>

              {article.subtitle && (
                <p className="mt-2.5 text-lg italic leading-snug text-[var(--ink-soft)] sm:text-xl font-body">
                  {article.subtitle}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-[var(--rule-soft)] py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] font-meta">
                <span className="flex items-center gap-1.5">
                  <Feather className="h-3.5 w-3.5 text-[var(--gold)]" />
                  Por {article.author}
                </span>
                <span>{dateLabel}</span>
              </div>
            </header>

            {/* Enchanted Photo Plate */}
            {article.imageUrl && (
              <div className="mb-6">
                <AnimatedPhotoFrame
                  src={article.imageUrl}
                  alt={article.title}
                  caption={article.imageCaption}
                  isAnimated={article.isAnimated}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            )}

            {/* Full Editorial Story Body */}
            <div className="space-y-4 text-left text-pretty text-lg leading-[1.7] text-[var(--ink)] font-body sm:text-[1.2rem]">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? "drop-cap" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Bottom Owl Post Callout */}
            <div className="mt-8 border-2 border-dashed border-[var(--gold)] bg-[var(--paper-surface)]/80 p-5 text-center">
              <p className="flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--gold)] font-meta">
                <Sparkles className="h-3.5 w-3.5" /> Não perca a próxima edição
              </p>
              <p className="mt-1 text-base text-[var(--ink-soft)] font-body">
                Assine gratuitamente o Correio Coruja e receba as atualizações de
                O Profeta Diário assim que forem impressas.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSubscribe();
                }}
                className="wax-seal mt-3 inline-flex cursor-pointer items-center gap-2 border border-amber-300/60 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-amber-100 transition-transform hover:scale-[1.03] font-meta"
              >
                <Feather className="h-3.5 w-3.5" />
                Assinar Correio Coruja
              </button>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
