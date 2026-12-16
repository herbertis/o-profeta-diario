"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChefHat,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Scissors,
  Sparkles,
} from "lucide-react";

const INGREDIENTS = [
  "2 xícaras de leite integral (ou vegetal)",
  "3 colheres (sopa) de caramelo de manteiga",
  "1 colher (sopa) de açúcar mascavo",
  "1/2 colher (chá) de extrato de baunilha",
  "Creme batido + pitada de canela mágica",
];

const PREP_STEPS = [
  "Aqueça o leite em fogo brando (sem ferver) e dissolva o açúcar mascavo mexendo no sentido horário com sua colher de pau.",
  "Misture a calda de caramelo de manteiga e a baunilha até perfumar toda a cozinha como o Três Vassouras.",
  "Sirva em canecas aquecidas, cubra com espuma cremosa batida e finalize com canela. Beba ainda quente!",
];

interface ComicPanel {
  caption: string;
  speech: string;
  scene: "owl_fly" | "owl_pie" | "owl_nap" | "wand_sleep" | "wand_cast" | "wand_chaos";
}

interface ComicStrip {
  id: string;
  title: string;
  subtitle: string;
  panels: ComicPanel[];
}

const COMIC_STRIPS: ComicStrip[] = [
  {
    id: "arquimedes",
    title: "As Trapalhadas da Coruja Arquimedes",
    subtitle: "Tirinha Oficial • Por B. Rabisco",
    panels: [
      {
        caption: "06h00 — Torre das Corujas",
        speech: "“Edição extra de O Profeta! Hoje eu bato o recorde de entrega!”",
        scene: "owl_fly",
      },
      {
        caption: "06h12 — Passando pelas Cozinhas",
        speech: "“Hmm... isso é cheiro de Torta de Abóbora saindo do forno?!”",
        scene: "owl_pie",
      },
      {
        caption: "16h30 — Mesa do Leitor",
        speech: "“Pelo menos o jornal matutino chegou... bem na hora do chá!”",
        scene: "owl_nap",
      },
    ],
  },
  {
    id: "accio_cafe",
    title: "Feitiço da Segunda-Feira",
    subtitle: "Tirinha Oficial • Por B. Rabisco",
    panels: [
      {
        caption: "Redação do Profeta — 07h05",
        speech: "“Olhos fechados... só preciso de um feitiço simples: Accio Café!”",
        scene: "wand_sleep",
      },
      {
        caption: "Um segundo depois...",
        speech: "“Ué... por que o corredor inteiro está tremendo?!”",
        scene: "wand_cast",
      },
      {
        caption: "Resultado do Feitiço",
        speech: "“Eu disse UM café, não todas as 47 xícaras do Ministério!”",
        scene: "wand_chaos",
      },
    ],
  },
];

function ComicIllustration({ scene }: { scene: ComicPanel["scene"] }) {
  switch (scene) {
    case "owl_fly":
      return (
        <svg viewBox="0 0 220 82" className="h-20 w-full" aria-hidden="true">
          {/* Moon & Stars */}
          <circle cx="32" cy="20" r="10" fill="currentColor" opacity="0.16" />
          <text x="176" y="20" fontSize="10" fill="currentColor" opacity="0.5">✦</text>
          <text x="64" y="18" fontSize="8" fill="currentColor" opacity="0.45">✦</text>
          {/* Speed lines */}
          <line x1="18" y1="44" x2="58" y2="44" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
          <line x1="28" y1="52" x2="62" y2="52" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
          {/* Flying Owl */}
          <g transform="translate(92, 16)">
            <path d="M4 22 Q24 2 44 22" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <ellipse cx="24" cy="28" rx="14" ry="16" fill="var(--paper-card)" stroke="currentColor" strokeWidth="2" />
            <circle cx="19" cy="23" r="3" fill="currentColor" />
            <circle cx="29" cy="23" r="3" fill="currentColor" />
            <polygon points="24,26 21,31 27,31" fill="currentColor" />
            {/* Rolled Newspaper under claws */}
            <rect x="8" y="45" width="32" height="9" rx="3" fill="var(--paper-surface)" stroke="currentColor" strokeWidth="1.6" />
            <line x1="14" y1="49.5" x2="34" y2="49.5" stroke="currentColor" strokeWidth="1" />
          </g>
          {/* Castle spires far below */}
          <path d="M160 80 L166 56 L172 80 M176 80 L185 48 L194 80 M196 80 L202 60 L208 80" fill="currentColor" opacity="0.22" />
        </svg>
      );
    case "owl_pie":
      return (
        <svg viewBox="0 0 220 82" className="h-20 w-full" aria-hidden="true">
          {/* Steaming Pumpkin Pie on windowsill */}
          <rect x="128" y="60" width="76" height="8" fill="currentColor" opacity="0.25" />
          <path d="M142 60 Q166 38 190 60 Z" fill="var(--paper-surface)" stroke="currentColor" strokeWidth="2" />
          {/* Aroma swirls */}
          <path d="M154 42 Q148 30 158 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M168 38 Q162 24 174 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M180 42 Q176 30 186 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          {/* Hypnotized Owl */}
          <g transform="translate(36, 18)">
            <ellipse cx="26" cy="30" rx="15" ry="17" fill="var(--paper-card)" stroke="currentColor" strokeWidth="2" />
            <circle cx="20" cy="24" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="20" cy="24" r="1.5" fill="currentColor" />
            <circle cx="32" cy="24" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="32" cy="24" r="1.5" fill="currentColor" />
            <polygon points="26,28 23,33 29,33" fill="currentColor" />
            <text x="48" y="20" fontSize="14" fill="currentColor">♥</text>
          </g>
        </svg>
      );
    case "owl_nap":
      return (
        <svg viewBox="0 0 220 82" className="h-20 w-full" aria-hidden="true">
          {/* Table */}
          <line x1="12" y1="68" x2="208" y2="68" stroke="currentColor" strokeWidth="2" />
          {/* Crumpled Newspaper */}
          <path d="M30 68 L40 44 L88 48 L82 68 Z" fill="var(--paper-surface)" stroke="currentColor" strokeWidth="1.8" />
          <line x1="46" y1="53" x2="78" y2="55" stroke="currentColor" strokeWidth="1.2" />
          <line x1="44" y1="60" x2="74" y2="61" stroke="currentColor" strokeWidth="1.2" />
          {/* Sleeping Full Owl */}
          <g transform="translate(115, 22)">
            <ellipse cx="28" cy="30" rx="19" ry="16" fill="var(--paper-card)" stroke="currentColor" strokeWidth="2" />
            <path d="M18 26 Q22 29 25 26" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M31 26 Q35 29 38 26" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <polygon points="28,29 25,33 31,33" fill="currentColor" />
            <text x="46" y="14" fontSize="11" fontWeight="bold" fill="currentColor">Zzz...</text>
          </g>
          {/* Pie crumbs */}
          <circle cx="102" cy="64" r="2" fill="currentColor" />
          <circle cx="109" cy="65" r="1.5" fill="currentColor" />
          <circle cx="174" cy="64" r="2" fill="currentColor" />
        </svg>
      );
    case "wand_sleep":
      return (
        <svg viewBox="0 0 220 82" className="h-20 w-full" aria-hidden="true">
          {/* Wizard Hat + Sleepy Face */}
          <g transform="translate(36, 10)">
            <polygon points="24,4 8,32 40,32" fill="currentColor" opacity="0.85" />
            <ellipse cx="24" cy="32" rx="22" ry="5" fill="currentColor" />
            <circle cx="24" cy="46" r="12" fill="var(--paper-card)" stroke="currentColor" strokeWidth="1.8" />
            <line x1="18" y1="45" x2="22" y2="45" stroke="currentColor" strokeWidth="1.6" />
            <line x1="26" y1="45" x2="30" y2="45" stroke="currentColor" strokeWidth="1.6" />
          </g>
          {/* Wand casting spark */}
          <line x1="88" y1="54" x2="144" y2="34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <text x="150" y="34" fontSize="16" fill="currentColor">✦</text>
          <text x="166" y="24" fontSize="10" fill="currentColor" opacity="0.65">✦</text>
        </svg>
      );
    case "wand_cast":
      return (
        <svg viewBox="0 0 220 82" className="h-20 w-full" aria-hidden="true">
          {/* Flying coffee mugs zooming in */}
          {[
            { x: 24, y: 18 },
            { x: 76, y: 36 },
            { x: 126, y: 16 },
            { x: 164, y: 42 },
          ].map((m, i) => (
            <g key={i} transform={`translate(${m.x}, ${m.y})`}>
              <line x1="-16" y1="10" x2="-3" y2="10" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
              <rect x="0" y="2" width="18" height="16" rx="2" fill="var(--paper-surface)" stroke="currentColor" strokeWidth="1.8" />
              <path d="M18 5 Q24 5 24 10 Q24 15 18 15" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </g>
          ))}
        </svg>
      );
    case "wand_chaos":
      return (
        <svg viewBox="0 0 220 82" className="h-20 w-full" aria-hidden="true">
          {/* Giant mountain of stacked mugs */}
          <line x1="16" y1="70" x2="204" y2="70" stroke="currentColor" strokeWidth="2" />
          {[32, 54, 76, 98, 120, 142, 164].map((x, idx) => (
            <rect
              key={idx}
              x={x}
              y={54}
              width="16"
              height="15"
              rx="2"
              fill="var(--paper-surface)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          ))}
          {[54, 76, 98, 120, 142].map((x, idx) => (
            <rect
              key={idx}
              x={x}
              y={38}
              width="16"
              height="15"
              rx="2"
              fill="var(--paper-card)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          ))}
          {[76, 98, 120].map((x, idx) => (
            <rect
              key={idx}
              x={x}
              y={22}
              width="16"
              height="15"
              rx="2"
              fill="var(--paper-surface)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          ))}
          <text x="96" y="16" fontSize="12" fill="currentColor">☕ ✦</text>
        </svg>
      );
  }
}

export function SidebarExtras() {
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [showSteps, setShowSteps] = useState(false);
  const [stripIndex, setStripIndex] = useState(0);

  const toggleIngredient = (idx: number) => {
    setCheckedItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const currentStrip = COMIC_STRIPS[stripIndex];

  return (
    <div className="mt-6 space-y-6">
      {/* 1. CULINÁRIA MÁGICA — RECEITA DO TRÊS VASSOURAS */}
      <section className="relative border-2 border-dashed border-[var(--rule)] bg-[var(--paper-surface)]/80 p-4 shadow-sm">
        {/* Vintage Scissors Cut Mark */}
        <span
          aria-hidden="true"
          className="absolute -top-2.5 right-3 flex items-center gap-1 bg-[var(--paper-card)] px-1.5 font-meta text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]"
        >
          <Scissors className="h-3 w-3" /> Recorte
        </span>

        <div className="border-b border-[var(--rule-soft)] pb-2.5 text-center">
          <p className="flex items-center justify-center gap-1.5 font-meta text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">
            <ChefHat className="h-3.5 w-3.5" />
            Culinária de Hogsmeade
          </p>
          <h4 className="mt-1 font-headline text-xl font-black leading-tight text-[var(--ink)]">
            Cerveja Amanteigada do Três Vassouras
          </h4>
          <p className="mt-0.5 font-body text-xs italic text-[var(--ink-muted)]">
            Receita encantada sem álcool • Rende 2 canecas fumegantes
          </p>
        </div>

        {/* Interactive Ingredients Checklist */}
        <div className="mt-3">
          <p className="font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
            Ingredientes (clique para marcar):
          </p>
          <ul className="mt-2 space-y-1.5">
            {INGREDIENTS.map((item, idx) => {
              const checked = checkedItems.includes(idx);
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleIngredient(idx)}
                    className="flex w-full cursor-pointer items-start gap-2 text-left font-body text-[0.94rem] leading-snug text-[var(--ink)] transition-opacity hover:opacity-85"
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border text-[10px] ${
                        checked
                          ? "border-[var(--gold)] bg-[var(--ink)] text-[var(--paper-card)]"
                          : "border-[var(--rule-soft)] bg-[var(--paper-card)]"
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                    <span
                      className={
                        checked
                          ? "line-through opacity-55"
                          : "text-[var(--ink-soft)]"
                      }
                    >
                      {item}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Collapsible Preparation Steps */}
        <button
          type="button"
          onClick={() => setShowSteps((v) => !v)}
          className="mt-3.5 flex w-full cursor-pointer items-center justify-between border border-[var(--rule-soft)] bg-[var(--paper-card)] px-3 py-2 font-meta text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--ink)] transition-colors hover:border-[var(--gold)]"
        >
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-[var(--gold)]" />
            {showSteps ? "Ocultar Modo de Preparo" : "Ver Modo de Preparo (3 passos)"}
          </span>
          {showSteps ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>

        <AnimatePresence>
          {showSteps && (
            <motion.ol
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-3 space-y-2 overflow-hidden border-t border-[var(--rule-soft)] pt-3 font-body text-sm leading-relaxed text-[var(--ink-soft)]"
            >
              {PREP_STEPS.map((step, i) => (
                <li key={i} className="flex gap-2">
                  <span className="font-meta text-xs font-black text-[var(--gold)]">
                    {i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </motion.ol>
          )}
        </AnimatePresence>
      </section>

      {/* 2. TIRINHA DE QUADRINHO DOS BRUXOS */}
      <section className="border-2 border-[var(--rule)] bg-[var(--paper-card)] p-3.5 shadow-md">
        <div className="mb-3 flex items-start justify-between gap-2 border-b-2 border-[var(--rule)] pb-2">
          <div>
            <p className="font-meta text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--crimson)]">
              ✦ Tirinha do Profeta ✦
            </p>
            <h4 className="mt-0.5 font-headline text-lg font-black leading-tight text-[var(--ink)]">
              {currentStrip.title}
            </h4>
            <p className="font-body text-[11px] italic text-[var(--ink-muted)]">
              {currentStrip.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setStripIndex((i) => (i + 1) % COMIC_STRIPS.length)
            }
            title="Trocar tirinha"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-[var(--rule-soft)] bg-[var(--paper-surface)] px-2 py-1 font-meta text-[9px] font-bold uppercase tracking-wider text-[var(--ink)] transition-colors hover:border-[var(--rule)] hover:bg-[var(--ink)] hover:text-[var(--paper-card)]"
          >
            <RefreshCw className="h-3 w-3" />
            Outra
          </button>
        </div>

        {/* 3 Vintage Newspaper Ink Panels */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStrip.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="space-y-2.5"
          >
            {currentStrip.panels.map((panel, idx) => (
              <div
                key={idx}
                className="overflow-hidden border border-[var(--rule)] bg-[var(--paper-surface)]/55"
              >
                <div className="flex items-center justify-between border-b border-[var(--rule-soft)] bg-[var(--ink)] px-2 py-0.5 font-meta text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--paper-card)]">
                  <span>{panel.caption}</span>
                  <span>#{idx + 1}</span>
                </div>

                <div className="px-2 pt-1.5 text-[var(--ink)]">
                  <ComicIllustration scene={panel.scene} />
                </div>

                <div className="border-t border-dashed border-[var(--rule-soft)] bg-[var(--paper-card)]/90 px-2.5 py-2 text-center font-body text-[0.9rem] italic leading-snug text-[var(--ink)]">
                  {panel.speech}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
