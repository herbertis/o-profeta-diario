"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather, Sparkles, X } from "lucide-react";
import { withBasePath } from "@/lib/assets";

interface HogwartsWelcomeModalProps {
  open: boolean;
  onClose: () => void;
}

export function HogwartsWelcomeModal({
  open,
  onClose,
}: HogwartsWelcomeModalProps) {
  const [breakingSeal, setBreakingSeal] = useState(false);

  const handleEnter = () => {
    setBreakingSeal(true);
    setTimeout(() => {
      setBreakingSeal(false);
      onClose();
    }, 380);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hogwarts-welcome-title"
        >
          {/* Candlelit Dark Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleEnter}
            className="fixed inset-0 bg-[#0d0906]/82 backdrop-blur-xs"
          />

          {/* Enchanted Hogwarts Parchment Letter */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.9, rotateX: 12 }}
            animate={{
              opacity: breakingSeal ? 0 : 1,
              y: breakingSeal ? -14 : 0,
              scale: breakingSeal ? 1.04 : 1,
              rotateX: 0,
            }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto border-[3px] border-[#8b6324] bg-[#f4e7c8] text-[#1a130e] shadow-[0_32px_100px_rgba(0,0,0,0.85)] outline outline-1 -outline-offset-[9px] outline-[#8b6324]/55"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 50% 0%, rgba(212, 161, 60, 0.2), transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(139, 99, 36, 0.16), transparent 60%)",
            }}
          >
            {/* Envelope Triangular Flap Illusion */}
            <div className="relative border-b-2 border-[#8b6324]/55 bg-gradient-to-b from-[#e4cf9f] via-[#eddab2] to-[#f4e7c8] px-6 pb-8 pt-6 text-center">
              <button
                type="button"
                onClick={handleEnter}
                aria-label="Fechar carta"
                className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#8b6324]/45 text-[#4a3724] transition-colors hover:bg-[#1a130e] hover:text-amber-100"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-meta text-[10px] font-bold uppercase tracking-[0.28em] text-[#1b5137]">
                ✦ Correio Coruja Especial • Entrega Matutina ✦
              </p>

              {/* Ornate Hogwarts-inspired Crest */}
              <div className="mx-auto mt-3 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#8b6324]/60" />
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#8b6324] bg-[#fbf3de] p-2 shadow-inner">
                  <img
                    src={withBasePath("/media/icon-harry-potter.webp")}
                    alt="Brasão Encantado"
                    className="h-11 w-11 object-contain sepia-[0.35] contrast-125"
                  />
                </div>
                <span className="h-px w-10 bg-[#8b6324]/60" />
              </div>

              <h2
                id="hogwarts-welcome-title"
                className="mt-3 font-masthead text-2xl font-black text-[#1a130e] sm:text-3xl"
              >
                Carta de Boas-Vindas
              </h2>
              <p className="mt-0.5 font-meta text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7a561e]">
                Endereçada ao Novo Leitor de O Profeta Diário
              </p>

              {/* Crimson Wax Seal Overlapping the Envelope Flap */}
              <motion.div
                animate={
                  breakingSeal
                    ? { scale: 1.5, rotate: 24, opacity: 0 }
                    : { scale: 1, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.35 }}
                className="wax-seal absolute -bottom-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-amber-300/65 font-gothic text-2xl text-amber-100"
              >
                P
              </motion.div>
            </div>

            {/* Letter Body (Classic Emerald Ink Greeting!) */}
            <div className="px-6 pb-7 pt-10 sm:px-9">
              <p className="font-headline text-lg font-bold italic text-[#184c33]">
                Prezado(a) Bruxo(a),
              </p>

              <div className="mt-3 space-y-3 text-left text-pretty text-[1.06rem] leading-[1.65] text-[#2a2017] font-body">
                <p>
                  Temos o prazer de informar que sua coruja acaba de entregar a
                  edição digital encantada de <strong>O Profeta Diário</strong>!
                  Aqui, as fotografias ganham vida, você pode alternar entre{" "}
                  <strong>Lumos</strong> (dia) e <strong>Nox</strong> (noite à
                  luz de velas), acender sua varinha mágica e até tentar
                  capturar o Pomo de Ouro escondido na página.
                </p>

                <p>
                  Nossas notícias continuam imaginando a{" "}
                  <strong>Nova Era do Mundo Bruxo</strong> anos após os grandes
                  acontecimentos de Hogwarts — acompanhando as jornadas de
                  novos e velhos personagens em um universo vivo e criativo.
                </p>
              </div>

              {/* Transparent Fan-Made Disclaimer Box */}
              <div className="mt-4 border border-dashed border-[#8b6324]/70 bg-[#ebdbb4]/85 p-3.5 text-sm leading-snug text-[#3d2e1e] font-body">
                <p className="flex items-center gap-1.5 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[#7c1c1c]">
                  <Sparkles className="h-3.5 w-3.5 text-[#9a6b1f]" />
                  Nota de Fã para Fã
                </p>
                <p className="mt-1">
                  Todo este projeto é uma <strong>criação independente feita por fãs</strong>,
                  com histórias livres que <strong>não seguem as publicações oficiais</strong> nem
                  possuem vínculo com marcas registradas. Foi feito unicamente
                  para você se divertir e sentir a magia de receber o seu
                  próprio jornal bruxo!
                </p>
              </div>

              {/* Signature */}
              <div className="mt-4 flex items-end justify-between text-sm text-[#3a2c1d] font-body">
                <div>
                  <p className="italic">Atenciosamente,</p>
                  <p className="font-headline text-base font-bold text-[#184c33]">
                    Redação Encantada de O Profeta Diário
                  </p>
                </div>
                <span className="font-meta text-[10px] uppercase tracking-widest text-[#7a6142]">
                  Beco Diagonal
                </span>
              </div>

              {/* Primary CTA: Break the Wax Seal */}
              <button
                type="button"
                onClick={handleEnter}
                className="wax-seal mt-6 flex w-full cursor-pointer items-center justify-center gap-2 border border-amber-300/65 px-6 py-3.5 font-meta text-xs font-bold uppercase tracking-[0.2em] text-amber-100 transition-transform hover:scale-[1.015] active:scale-[0.985]"
              >
                <Feather className="h-4 w-4 text-amber-200" />
                Quebrar o Selo e Abrir o Jornal
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
