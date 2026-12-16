"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Eye,
  Feather,
  Flame,
  Mail,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  Wand2,
} from "lucide-react";
import { MagicalEffects } from "@/components/newspaper/MagicalEffects";
import {
  HOGWARTS_HOUSE_THEMES,
  HOUSE_LIST,
  type HouseKey,
} from "@/lib/houses";
import { withBasePath } from "@/lib/assets";

const PREVIEW_FEATURES = [
  {
    tag: "MANCHETES DA NOVA ERA",
    title: "Fotografias Encantadas & Histórias Pós-Hogwarts",
    description:
      "Reportagens inéditas que imaginam o futuro do mundo bruxo, com fotografias que se movem no pergaminho e leitura imersiva.",
    previewImage: "/media/harry-potter.gif",
  },
  {
    tag: "AS 4 CASAS DE HOGWARTS",
    title: "Jornal Vivo nas Cores da Sua Casa",
    description:
      "Escolha Grifinória, Sonserina, Corvinal ou Lufa-Lufa — ou deixe o Chapéu Seletor escolher — e desbloqueie o boletim da sua Sala Comunal.",
    previewImage:
      "/media/tumblr_7876be44242e92b834f8b243df7659fa_d903c243_540.gif",
  },
  {
    tag: "MEMORIAL & SURPRESAS",
    title: "Tributo Lumos, Bilhete 9¾, Receitas & Tirinhas",
    description:
      "Erga sua varinha no Memorial dos Grandes Nomes, encontre o Pomo de Ouro escondido, prepare Cerveja Amanteigada e divirta-se com tirinhas bruxas.",
    previewImage: "/media/hogsmeade-david-lee-thompson.jpg",
  },
];

export function ComingSoonPage() {
  const [isNox, setIsNox] = useState(true);
  const [wandEnabled, setWandEnabled] = useState(true);
  const [selectedHouse, setSelectedHouse] = useState<HouseKey>("GRIFINORIA");
  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // VIP Waitlist Form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [vipPass, setVipPass] = useState<{
    code: string;
    name: string;
    house: string;
  } | null>(null);

  const theme = HOGWARTS_HOUSE_THEMES[selectedHouse];

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((c) => (c === msg ? null : c)), 3800);
  };

  const handleVipSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
        await new Promise((r) => setTimeout(r, 450));
        const code = `VIP-PD-${Math.floor(1000 + Math.random() * 9000)}`;
        localStorage.setItem(
          "profeta_vip_launch",
          JSON.stringify({ name, email, house: theme.name, code })
        );
        setVipPass({ code, name, house: theme.name });
        showToast(
          `${theme.crest} Passe VIP selado! Você será avisado(a) assim que o jornal abrir.`
        );
        return;
      }

      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          house: theme.name,
          owlDeliveryTime: "Amanhecer",
          frequency: "EDICAO_EXTRA",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Não foi possível enviar sua coruja.");
        return;
      }

      setVipPass({
        code: data.subscriber.certificateCode,
        name: data.subscriber.name,
        house: data.subscriber.house,
      });
      showToast(
        `${theme.crest} Coruja registrada! Você está na lista VIP de estreia.`
      );
    } catch {
      setError("A coruja encontrou uma tempestade mágica. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`parchment-shell paper-grain relative min-h-screen overflow-x-hidden pb-16 ${
        isNox ? "theme-nox" : ""
      }`}
    >
      {/* Floating Embers, Lumos Wand & Golden Snitch */}
      <MagicalEffects
        wandEnabled={wandEnabled}
        isNox={isNox}
        onSnitchCatch={() =>
          showToast(
            `✨ Você capturou o Pomo de Ouro da Pré-Estreia! +150 pontos para ${theme.name}!`
          )
        }
      />

      {/* Ambient Dynamic House Glow Behind Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 15%, ${theme.glowColor}, transparent 58%)`,
        }}
      />

      {/* Top Breaking Teaser Ticker */}
      <div
        style={{
          background: theme.ribbonBg,
          borderColor: theme.borderColor,
        }}
        className="relative z-20 overflow-hidden border-b-2 py-1.5 text-white transition-all duration-500"
      >
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap font-meta text-[11px] uppercase tracking-[0.18em]">
          <span className="flex items-center gap-2">
            <Flame className="h-3.5 w-3.5 text-amber-300" />
            <span>
              EM BREVE EM OPROFETADIARIO.COM.BR ✦ AS PRENSAS ENCANTADAS ESTÃO
              AQUECENDO ✦ FOTOGRAFIAS EM MOVIMENTO, CASAS DE HOGWARTS E MUITA
              MAGIA A CAMINHO
            </span>
          </span>
          <span className="flex items-center gap-2" aria-hidden="true">
            <Flame className="h-3.5 w-3.5 text-amber-300" />
            <span>
              EM BREVE EM OPROFETADIARIO.COM.BR ✦ AS PRENSAS ENCANTADAS ESTÃO
              AQUECENDO ✦ FOTOGRAFIAS EM MOVIMENTO, CASAS DE HOGWARTS E MUITA
              MAGIA A CAMINHO
            </span>
          </span>
        </div>
      </div>

      {/* Top Minimal Utility Controls */}
      <div className="relative z-20 mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <span className="inline-flex items-center gap-1.5 font-meta text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)] sm:text-xs">
          <Sparkles className="h-3.5 w-3.5" />
          oprofetadiario.com.br
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWandEnabled((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-wider transition-all ${
              wandEnabled
                ? "border-[var(--gold)] bg-[var(--gold)]/20 text-[var(--ink)]"
                : "border-[var(--rule-soft)] text-[var(--ink-muted)]"
            }`}
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Varinha</span>
          </button>

          <button
            type="button"
            onClick={() => setIsNox((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--rule-soft)] px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-wider text-[var(--ink)] hover:border-[var(--gold)]"
          >
            {isNox ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300" />
                Lumos
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--gold)]" />
                Nox
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Broadsheet Teaser Card */}
      <main className="relative z-10 mx-auto max-w-5xl px-3 pt-2 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            borderTop: `4px solid ${theme.borderColor}`,
          }}
          className="broadsheet-page px-5 py-8 sm:px-10 sm:py-11"
        >
          {/* HERO MASTHEAD */}
          <header className="text-center">
            <div className="inline-flex items-center gap-2 border border-[var(--gold)] bg-[var(--gold)]/15 px-3.5 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" />
              Edição de Estreia • Em Breve
              <Sparkles className="h-3.5 w-3.5" />
            </div>

            <div className="mt-5 flex items-center justify-center gap-4 sm:gap-7">
              <img
                src={withBasePath("/media/icon-harry-potter.webp")}
                alt="Brasão Mágico"
                className={`hidden h-14 w-14 object-contain sm:block md:h-20 md:w-20 ${
                  isNox ? "invert sepia brightness-90" : "sepia-[0.4]"
                }`}
              />
              <div>
                <h1 className="font-masthead text-4xl font-black leading-[0.98] tracking-wide text-[var(--ink)] sm:text-6xl md:text-7xl">
                  O Profeta Diário
                </h1>
                <p className="mt-2 font-body text-base italic text-[var(--ink-muted)] sm:text-lg">
                  “Algo extraordinário está prestes a ganhar vida no pergaminho...”
                </p>
              </div>
              <img
                src={withBasePath("/media/icon-harry-potter.webp")}
                alt="Brasão Mágico Espelhado"
                className={`hidden h-14 w-14 -scale-x-100 object-contain sm:block md:h-20 md:w-20 ${
                  isNox ? "invert sepia brightness-90" : "sepia-[0.4]"
                }`}
              />
            </div>

            {/* Double-ruled Launch Teaser Strip */}
            <div className="double-rule-y mt-6">
              <div className="double-rule-y-inner grid grid-cols-1 divide-y divide-[var(--rule-soft)] font-meta text-[11px] font-semibold uppercase tracking-[0.16em] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="py-2 text-[var(--gold)]">
                  Edição Especial #001
                </div>
                <div className="py-2 font-bold">
                  Estreia em Breve • Beco Diagonal
                </div>
                <div className="py-2 text-[var(--ink-muted)]">
                  Acesso Gratuito por Coruja
                </div>
              </div>
            </div>
          </header>

          {/* INTERACTIVE HOUSE COLOR SELECTOR PREVIEW */}
          <section className="mt-8 text-center">
            <p className="font-meta text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--ink-muted)]">
              ✦ Experimente a magia agora — Escolha sua Casa de Hogwarts ✦
            </p>
            <div className="mx-auto mt-3 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
              {HOUSE_LIST.map((h) => {
                const active = h.key === selectedHouse;
                return (
                  <button
                    key={h.key}
                    type="button"
                    onClick={() => setSelectedHouse(h.key)}
                    style={
                      active
                        ? {
                            background: h.gradient,
                            borderColor: h.borderColor,
                            boxShadow: `0 10px 26px -8px ${h.glowColor}`,
                          }
                        : undefined
                    }
                    className={`flex cursor-pointer items-center justify-center gap-2 border-2 px-3 py-2.5 font-meta text-xs font-bold uppercase tracking-wider transition-all ${
                      active
                        ? "scale-[1.03] text-white"
                        : "border-[var(--rule-soft)] bg-[var(--paper-surface)]/70 text-[var(--ink)] hover:border-[var(--rule)]"
                    }`}
                  >
                    <span className="text-lg leading-none">{h.crest}</span>
                    <span>{h.name}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* CENTERPIECE: SECRET ENVELOPE + VIP WAITLIST */}
          <section className="mt-9 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            {/* Left: Mystery Envelope / Sneak Peek Trigger */}
            <div
              style={{
                background: theme.gradient,
                borderColor: theme.borderColor,
                boxShadow: `0 20px 48px -12px ${theme.glowColor}`,
              }}
              className="relative flex flex-col justify-between overflow-hidden border-[3px] p-6 text-[#f8eed8] transition-all duration-500 lg:col-span-6"
            >
              <div
                aria-hidden="true"
                style={{ borderColor: `${theme.borderColor}60` }}
                className="pointer-events-none absolute inset-2.5 border"
              />

              <div className="relative z-10">
                <span
                  style={{
                    color: theme.accentText,
                    backgroundColor: theme.badgeBg,
                    borderColor: `${theme.borderColor}70`,
                  }}
                  className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.2em]"
                >
                  {theme.crest} Surpresa da {theme.name}
                </span>

                <h2 className="mt-4 font-headline text-3xl font-black italic leading-tight text-white">
                  Um Jornal Mágico Como Você Nunca Viu
                </h2>

                <p className="mt-3 text-left text-pretty font-body text-[1.06rem] leading-[1.65] text-white/90">
                  Estamos finalizando os últimos feitiços de{" "}
                  <strong>O Profeta Diário</strong> — uma edição digital criada
                  de fã para fã onde a história do mundo bruxo continua anos
                  após Hogwarts, com páginas vivas, fotografias em movimento e
                  segredos interativos escondidos em cada coluna.
                </p>

                {/* Animated Press Progress Bar */}
                <div className="mt-5 border border-white/20 bg-black/30 p-3.5">
                  <div className="flex items-center justify-between font-meta text-[10px] font-bold uppercase tracking-[0.16em]">
                    <span style={{ color: theme.accentText }}>
                      Encantamento das Prensas
                    </span>
                    <span className="text-white">92% Concluído</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/60">
                    <motion.div
                      initial={{ width: "18%" }}
                      animate={{ width: "92%" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      style={{ backgroundColor: theme.borderColor }}
                      className="h-full rounded-full shadow-[0_0_12px_rgba(255,220,130,0.8)]"
                    />
                  </div>
                  <p className="mt-2 font-body text-xs italic text-white/75">
                    Últimos ajustes: treinando as corujas entregadoras e polindo
                    o Pomo de Ouro...
                  </p>
                </div>
              </div>

              {/* Reveal Sneak Peek Button */}
              <button
                type="button"
                onClick={() => {
                  setPreviewUnlocked(true);
                  setTimeout(() => {
                    document
                      .getElementById("previa-edicao")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 120);
                }}
                style={{
                  borderColor: theme.borderColor,
                  color: theme.accentText,
                }}
                className="relative z-10 mt-6 flex w-full cursor-pointer items-center justify-center gap-2 border-2 bg-black/35 px-4 py-3 font-meta text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:bg-white/15"
              >
                <Eye className="h-4 w-4" />
                {previewUnlocked
                  ? "Prévia Secreta Revelada Abaixo ↓"
                  : "✦ Espiar o que está por vir ✦"}
              </button>
            </div>

            {/* Right: VIP Owl Post Launch Waitlist */}
            <div className="flex flex-col justify-between border-2 border-[var(--rule)] bg-[var(--paper-surface)]/80 p-6 shadow-md lg:col-span-6">
              <div>
                <div className="flex items-center gap-2 font-meta text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--crimson)]">
                  <Feather className="h-3.5 w-3.5 text-[var(--gold)]" />
                  Lista VIP de Lançamento • Correio Coruja
                </div>

                <h3 className="mt-2 font-masthead text-2xl font-black text-[var(--ink)] sm:text-3xl">
                  Receba sua Coruja na Estreia
                </h3>
                <p className="mt-1.5 text-left text-pretty font-body text-[1.02rem] leading-relaxed text-[var(--ink-soft)]">
                  Deixe seu nome e e-mail para receber o aviso encantado assim
                  que <strong>oprofetadiario.com.br</strong> abrir oficialmente
                  as portas.
                </p>
              </div>

              {vipPass ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-5 border-2 border-dashed border-[var(--gold)] bg-[var(--paper-card)] p-5 text-center"
                >
                  <div className="wax-seal mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-200/70 text-amber-100">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <p className="font-meta text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--crimson)]">
                    Passe VIP de Pré-Estreia Selado
                  </p>
                  <h4 className="mt-1 font-headline text-2xl font-bold text-[var(--ink)]">
                    Até breve, {vipPass.name}!
                  </h4>
                  <p className="mt-2 font-mono text-sm font-bold text-[var(--gold)]">
                    SELO: {vipPass.code} • {vipPass.house}
                  </p>
                  <p className="mt-2 font-body text-sm italic text-[var(--ink-muted)]">
                    Sua coruja já está reservada para o momento exato da estreia
                    de O Profeta Diário.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleVipSubmit} className="mt-5 space-y-3.5">
                  {error && (
                    <div className="border border-red-700/50 bg-red-900/15 px-3 py-2 text-sm text-red-400">
                      ⚠️ {error}
                    </div>
                  )}

                  <div>
                    <label className="mb-1 flex items-center gap-1.5 font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      <User className="h-3.5 w-3.5 text-[var(--gold)]" />
                      Seu Nome Bruxo(a)
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Luna Scamander"
                      className="w-full border border-[var(--rule-soft)] bg-[var(--paper-card)] px-3.5 py-2.5 font-body text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--gold)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 flex items-center gap-1.5 font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      <Mail className="h-3.5 w-3.5 text-[var(--gold)]" />
                      E-mail para a Coruja
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@hogwarts.com"
                      className="w-full border border-[var(--rule-soft)] bg-[var(--paper-card)] px-3.5 py-2.5 font-body text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--gold)] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between border border-[var(--rule-soft)] bg-[var(--paper-card)]/70 px-3 py-2 text-xs">
                    <span className="font-meta uppercase tracking-wider text-[var(--ink-muted)]">
                      Casa escolhida:
                    </span>
                    <span className="font-meta font-bold text-[var(--gold)]">
                      {theme.crest} {theme.name}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="wax-seal flex w-full cursor-pointer items-center justify-center gap-2 border border-amber-300/60 px-5 py-3.5 font-meta text-xs font-bold uppercase tracking-[0.2em] text-amber-100 transition-transform hover:scale-[1.01] disabled:opacity-60"
                  >
                    <Feather className="h-4 w-4" />
                    {submitting
                      ? "Selando Passe VIP..."
                      : "Quero Ser Avisado na Estreia"}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-center font-body text-xs text-[var(--ink-muted)]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--gold)]" />
                    100% gratuito • Sem spam •{" "}
                    <Link
                      href="/privacidade"
                      className="underline decoration-dotted hover:text-[var(--ink)]"
                    >
                      Política de Privacidade
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </section>

          {/* SNEAK PEEK SECTION: "PRÉVIA DO QUE ESTÁ POR VIR" */}
          <section
            id="previa-edicao"
            className="double-rule-top mt-10 pt-8"
          >
            <div className="mb-6 text-center">
              <p className="font-meta text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--gold)]">
                ✦ Prévia Exclusiva da Redação ✦
              </p>
              <h3 className="mt-1 font-headline text-2xl font-black italic text-[var(--ink)] sm:text-3xl">
                Um Pequeno Vislumbre do Que Está por Vir
              </h3>
              <p className="mx-auto mt-1.5 max-w-2xl font-body text-base text-[var(--ink-soft)]">
                Veja o que está sendo preparado nas oficinas encantadas do Beco
                Diagonal para a grande estreia:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {PREVIEW_FEATURES.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.45 }}
                  className="group flex flex-col justify-between overflow-hidden border border-[var(--rule-soft)] bg-[var(--paper-surface)]/70 p-4 transition-all hover:border-[var(--gold)] hover:shadow-lg"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden border border-[var(--rule)] bg-black">
                      <img
                        src={withBasePath(item.previewImage)}
                        alt={item.title}
                        className={`h-full w-full object-cover transition-all duration-700 ${
                          previewUnlocked
                            ? "newspaper-photo scale-[1.02]"
                            : "scale-105 blur-[3px] brightness-75 grayscale group-hover:blur-0 group-hover:brightness-100 group-hover:grayscale-0"
                        }`}
                      />
                      {!previewUnlocked && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-500 group-hover:opacity-0">
                          <span className="border border-amber-300/70 bg-black/75 px-2.5 py-1 font-meta text-[9px] font-bold uppercase tracking-[0.2em] text-amber-200">
                            Passe o mouse para revelar
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="mt-3 font-meta text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">
                      ✦ {item.tag}
                    </p>
                    <h4 className="mt-1 font-headline text-xl font-extrabold leading-snug text-[var(--ink)]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-left text-pretty font-body text-[0.98rem] leading-[1.58] text-[var(--ink-soft)]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Footer Colophon */}
          <footer className="double-rule-top mt-10 pt-5 text-center text-xs text-[var(--ink-muted)]">
            <p className="font-meta uppercase tracking-[0.18em]">
              © {new Date().getFullYear()} O Profeta Diário • oprofetadiario.com.br
            </p>
            <p className="mx-auto mt-2 max-w-2xl font-body text-xs italic leading-relaxed">
              Projeto independente feito de fã para fã com histórias criativas
              que não seguem publicações oficiais nem possuem vínculo com marcas
              registradas — criado apenas para diversão e magia.{" "}
              <Link
                href="/privacidade"
                className="underline decoration-dotted hover:text-[var(--ink)]"
              >
                Política de Privacidade
              </Link>
            </p>
          </footer>
        </motion.div>
      </main>

      {/* Magical Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 border border-amber-300/60 bg-[#1a130e]/95 px-5 py-2.5 text-center font-meta text-xs font-semibold tracking-wider text-amber-100 shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
