"use client";

import React from "react";
import {
  Building2,
  Bus,
  HeartPulse,
  Landmark,
  Scale,
  Shield,
  Sparkles,
  Store,
} from "lucide-react";

const SPONSORS = [
  {
    name: "Banco Gringotts",
    location: "Beco Diagonal • Desde 1474",
    tagline: "Cofres de Alta Segurança & Câmbio de Galeões",
    copy: "Protegido por encantamentos ancestrais e gestão moderna de finanças bruxas. Consulte condições especiais para jovens estudantes.",
    stamp: "CONFIANÇA MILENAR",
    style: "dark-gold",
  },
  {
    name: "Gemialidades Weasley",
    location: "Nº 93 • Beco Diagonal",
    tagline: "Orelhas Extensíveis, Fogos & Escudos de Bolso",
    copy: "O endereço mais animado da Grã-Bretanha! Novidades criadas por Jorge & Rony Weasley com entrega rápida por coruja.",
    stamp: "NOVIDADE NO BECO",
    style: "crimson",
  },
  {
    name: "Loja Olivaras",
    location: "Beco Diagonal • Desde 382 a.C.",
    tagline: "Fabricantes de Varinhas de Qualidade",
    copy: "A varinha escolhe o bruxo. Polimento artesanal e inspeção de núcleos de Pena de Fênix, Coração de Dragão e Pelo de Unicórnio.",
    stamp: "TRADIÇÃO",
    style: "parchment",
  },
  {
    name: "O Três Vassouras",
    location: "Rua Principal • Hogsmeade",
    tagline: "A Melhor Cerveja Amanteigada da Escócia",
    copy: "Servida bem quente no inverno ou gelada no Festival de Verão. Ambiente acolhedor comandado por Madame Rosmerta.",
    stamp: "HOGSMEADE",
    style: "parchment",
  },
  {
    name: "Dedosdemel",
    location: "Hogsmeade • Doceria Encantada",
    tagline: "Sapos de Chocolate & Feijõezinhos de Todos os Sabores",
    copy: "Novas figurinhas colecionáveis da Nova Era Bruxa em cada embalagem de Sapo de Chocolate!",
    stamp: "DOCES MÁGICOS",
    style: "parchment",
  },
  {
    name: "Firebolt & Nimbus",
    location: "Artigos de Qualidade para Quadribol",
    tagline: "Linha Firebolt Suprema — Alta Velocidade",
    copy: "Aceleração de 0 a 240 km/h em 10 segundos com freio encantado de precisão. Aprovada pela Liga Europeia de Quadribol.",
    stamp: "QUADRIBOL",
    style: "dark-gold",
  },
] as const;

const PUBLIC_AGENCIES = [
  {
    icon: Scale,
    title: "Ministério da Magia",
    department: "Gabinete da Ministra Hermione Granger",
    location: "Whitehall • Londres (Acesso via Cabine Telefônica / Rede de Flu)",
    notice: "Atendimento ao cidadão bruxo de segunda a sexta • Paz e Transparência.",
  },
  {
    icon: HeartPulse,
    title: "Hospital St. Mungus",
    department: "Para Doenças e Acidentes Mágicos",
    location: "Entrada pela Loja Purge & Dowse Ltda. • Emergência 24h",
    notice: "Enfermarias especializadas em acidentes com poções, feitiços e mordidas mágicas.",
  },
  {
    icon: Bus,
    title: "Transportes Mágicos",
    department: "Rede de Flu, Chaves de Portal & Nôitibus Andante",
    location: "Departamento Oficial • Nível 6 do Ministério",
    notice: "Bruxo em apuros? Estenda a mão da varinha para chamar o Nôitibus Andante.",
  },
  {
    icon: Shield,
    title: "Escritório dos Aurores",
    department: "Execução das Leis da Magia • Chefe: Harry Potter",
    location: "Nível 2 do Ministério • Vigilância Permanente",
    notice: "Denúncias de artefatos das trevas podem ser enviadas por Patrono ou Coruja Selada.",
  },
];

export function WizardingSponsorsSection() {
  return (
    <div className="space-y-7">
      {/* 1. PATROCINADORES & CLASSIFICADOS DO BECO DIAGONAL */}
      <section className="border-b-2 border-[var(--rule)] pb-7">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-1.5 font-meta text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--gold)]">
              <Store className="h-3.5 w-3.5" />
              Anúncios & Patrocinadores Oficiais
            </p>
            <h3 className="mt-0.5 font-headline text-2xl font-black italic text-[var(--ink)]">
              Comércio Encantado do Beco Diagonal & Hogsmeade
            </h3>
          </div>
          <span className="font-meta text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            ✦ Classificados Verificados ✦
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SPONSORS.map((ad) => {
            const isDark = ad.style === "dark-gold";
            const isCrimson = ad.style === "crimson";

            return (
              <div
                key={ad.name}
                style={
                  isCrimson
                    ? {
                        background:
                          "linear-gradient(155deg, #5e1016 0%, #38090d 100%)",
                      }
                    : isDark
                      ? {
                          background:
                            "linear-gradient(155deg, #211a12 0%, #14100b 100%)",
                        }
                      : undefined
                }
                className={`relative flex flex-col justify-between border-2 p-4 transition-transform duration-300 hover:-translate-y-0.5 ${
                  isDark || isCrimson
                    ? "border-[#d4a13c] text-[#f7ebd0] shadow-md outline outline-1 -outline-offset-[5px] outline-[#d4a13c]/45"
                    : "border-[var(--rule)] bg-[var(--paper-surface)]/75 text-[var(--ink)] outline outline-1 -outline-offset-[5px] outline-[var(--rule-soft)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-meta text-[9px] font-bold uppercase tracking-[0.18em] ${
                        isDark || isCrimson
                          ? "text-[#f2cb72]"
                          : "text-[var(--gold)]"
                      }`}
                    >
                      ✦ {ad.stamp}
                    </span>
                    <Sparkles
                      className={`h-3 w-3 shrink-0 ${
                        isDark || isCrimson
                          ? "text-[#f2cb72]"
                          : "text-[var(--gold)]"
                      }`}
                    />
                  </div>

                  <h4
                    className={`mt-1.5 font-masthead text-lg font-black uppercase leading-tight tracking-wide ${
                      isDark || isCrimson ? "text-white" : "text-[var(--ink)]"
                    }`}
                  >
                    {ad.name}
                  </h4>

                  <p
                    className={`mt-0.5 font-meta text-[9px] uppercase tracking-[0.14em] ${
                      isDark || isCrimson
                        ? "text-[#f0cf84]/85"
                        : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {ad.location}
                  </p>

                  <p
                    className={`mt-2 border-t pt-2 font-headline text-sm font-bold italic leading-snug ${
                      isDark || isCrimson
                        ? "border-[#d4a13c]/35 text-[#ffe6a3]"
                        : "border-[var(--rule-soft)] text-[var(--ink)]"
                    }`}
                  >
                    {ad.tagline}
                  </p>

                  <p
                    className={`mt-1.5 text-left text-pretty font-body text-[0.92rem] leading-[1.5] ${
                      isDark || isCrimson
                        ? "text-[#f2e4c4]/85"
                        : "text-[var(--ink-soft)]"
                    }`}
                  >
                    {ad.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. ÓRGÃOS PÚBLICOS & UTILIDADE DO MUNDO BRUXO */}
      <section className="border-2 border-[var(--rule)] bg-[var(--paper-surface)]/85 p-5 shadow-sm outline outline-1 -outline-offset-[6px] outline-[var(--rule-soft)]">
        <div className="mb-4 border-b-2 border-[var(--rule)] pb-3 text-center">
          <p className="flex items-center justify-center gap-1.5 font-meta text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--crimson)]">
            <Landmark className="h-3.5 w-3.5" />
            Utilidade Pública • Comunidade Mágica Britânica
            <Landmark className="h-3.5 w-3.5" />
          </p>
          <h3 className="mt-1 font-masthead text-xl font-black uppercase tracking-wider text-[var(--ink)] sm:text-2xl">
            Órgãos Públicos & Serviços Oficiais do Mundo Bruxo
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PUBLIC_AGENCIES.map((agency) => {
            const Icon = agency.icon;
            return (
              <div
                key={agency.title}
                className="flex items-start gap-3 border border-[var(--rule-soft)] bg-[var(--paper-card)]/85 p-3.5 transition-colors hover:border-[var(--gold)]"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--gold)] bg-[var(--ink)] text-[var(--paper-card)]">
                  <Icon className="h-5 w-5 text-amber-300" />
                </div>

                <div className="min-w-0">
                  <h4 className="font-headline text-base font-extrabold leading-tight text-[var(--ink)]">
                    {agency.title}
                  </h4>
                  <p className="font-meta text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--gold)]">
                    {agency.department}
                  </p>
                  <p className="mt-1 font-body text-xs italic text-[var(--ink-muted)]">
                    <Building2 className="mr-1 inline h-3 w-3" />
                    {agency.location}
                  </p>
                  <p className="mt-1.5 text-left text-pretty font-body text-[0.92rem] leading-snug text-[var(--ink-soft)]">
                    {agency.notice}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
