"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Feather,
  Mail,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { ArticleDTO, EditionDTO } from "@/types/newspaper";
import { MagicalEffects } from "./MagicalEffects";
import { NewspaperMasthead } from "./NewspaperMasthead";
import { AnimatedPhotoFrame } from "./AnimatedPhotoFrame";
import { HogwartsTicketCard } from "./HogwartsTicketCard";
import { WantedPosterCard } from "./WantedPosterCard";
import { MemorialCard } from "./MemorialCard";
import { HogwartsHouseHub } from "./HogwartsHouseHub";
import { SidebarExtras } from "./SidebarExtras";
import { WizardingSponsorsSection } from "./WizardingSponsorsSection";
import { SubscribeModal } from "./SubscribeModal";
import { ArticleReaderModal } from "./ArticleReaderModal";
import { HogwartsWelcomeModal } from "./HogwartsWelcomeModal";
import {
  CookieConsentBanner,
  type CookiePreferences,
} from "./CookieConsentBanner";
import {
  HOGWARTS_HOUSE_THEMES,
  HOUSE_LIST,
  mapHouseNameToKey,
  type HouseKey,
} from "@/lib/houses";
import { withBasePath } from "@/lib/assets";

interface NewspaperClientProps {
  initialEdition: EditionDTO | null;
  editions: Pick<EditionDTO, "id" | "number" | "title" | "dateLabel">[];
  initialSubscriberCount: number;
}

export function NewspaperClient({
  initialEdition,
  editions,
  initialSubscriberCount,
}: NewspaperClientProps) {
  const [edition, setEdition] = useState<EditionDTO | null>(initialEdition);
  const [subscriberCount, setSubscriberCount] = useState(
    initialSubscriberCount
  );
  const [isNox, setIsNox] = useState(false);
  const [wandEnabled, setWandEnabled] = useState(true);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<ArticleDTO | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("TODAS");
  const [loadingEdition, setLoadingEdition] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);
  const [cookieConsentPending, setCookieConsentPending] = useState(false);
  const [allowPrefCookies, setAllowPrefCookies] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<HouseKey>("GRIFINORIA");
  const [registeredHouse, setRegisteredHouse] = useState<HouseKey | null>(null);
  const [subscribeHousePreset, setSubscribeHousePreset] = useState<
    string | undefined
  >(undefined);

  const activeHouseTheme = HOGWARTS_HOUSE_THEMES[selectedHouse];

  // Initialize Welcome Letter & Cookie Consent state on client mount
  useEffect(() => {
    try {
      const seenWelcome = localStorage.getItem("profeta_welcome_seen_v1");
      const savedConsentRaw = localStorage.getItem("profeta_cookie_consent");
      const savedHouse = localStorage.getItem(
        "profeta_selected_house"
      ) as HouseKey | null;
      const savedRegisteredHouse = localStorage.getItem(
        "profeta_registered_house"
      ) as HouseKey | null;

      if (savedHouse && HOGWARTS_HOUSE_THEMES[savedHouse]) {
        setSelectedHouse(savedHouse);
      }
      if (savedRegisteredHouse && HOGWARTS_HOUSE_THEMES[savedRegisteredHouse]) {
        setRegisteredHouse(savedRegisteredHouse);
      }

      if (savedConsentRaw) {
        const parsed = JSON.parse(savedConsentRaw) as CookiePreferences;
        setAllowPrefCookies(Boolean(parsed.preferences));
        if (parsed.preferences) {
          const uiRaw = localStorage.getItem("profeta_ui_prefs");
          if (uiRaw) {
            const ui = JSON.parse(uiRaw) as {
              isNox?: boolean;
              wandEnabled?: boolean;
            };
            if (typeof ui.isNox === "boolean") setIsNox(ui.isNox);
            if (typeof ui.wandEnabled === "boolean")
              setWandEnabled(ui.wandEnabled);
          }
        }
      } else {
        setCookieConsentPending(true);
      }

      if (!seenWelcome) {
        const timer = setTimeout(() => setWelcomeOpen(true), 280);
        return () => clearTimeout(timer);
      } else if (!savedConsentRaw) {
        setCookieBannerVisible(true);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  // Persist theme & wand preferences only if user accepted preference cookies
  useEffect(() => {
    if (!allowPrefCookies) return;
    try {
      localStorage.setItem(
        "profeta_ui_prefs",
        JSON.stringify({ isNox, wandEnabled })
      );
    } catch {
      // ignore
    }
  }, [isNox, wandEnabled, allowPrefCookies]);

  const handleCloseWelcome = () => {
    setWelcomeOpen(false);
    try {
      localStorage.setItem("profeta_welcome_seen_v1", "1");
    } catch {
      // ignore
    }
    if (cookieConsentPending) {
      setTimeout(() => setCookieBannerVisible(true), 260);
    }
  };

  const handleSaveCookies = (prefs: CookiePreferences) => {
    setAllowPrefCookies(prefs.preferences);
    setCookieConsentPending(false);
    setCookieBannerVisible(false);
    try {
      localStorage.setItem("profeta_cookie_consent", JSON.stringify(prefs));
      document.cookie = `profeta_cookie_consent=${encodeURIComponent(
        prefs.preferences ? "all" : "essential"
      )}; path=/; max-age=15552000; SameSite=Lax`;
      if (!prefs.preferences) {
        localStorage.removeItem("profeta_ui_prefs");
      }
    } catch {
      // ignore
    }
    showToast(
      prefs.preferences
        ? "Preferências de cookies salvas com sucesso!"
        : "Configurado para usar apenas cookies essenciais."
    );
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 4000);
  };

  const handleSelectEdition = async (editionId: string) => {
    if (!edition || editionId === edition.id) return;
    setLoadingEdition(true);
    try {
      const [edRes, artRes] = await Promise.all([
        fetch("/api/editions"),
        fetch(`/api/articles?editionId=${editionId}`),
      ]);
      const edJson = await edRes.json();
      const artJson = await artRes.json();
      const found = (edJson.editions as EditionDTO[]).find(
        (e) => e.id === editionId
      );
      if (found) {
        setEdition({ ...found, articles: artJson.articles || [] });
        setActiveCategory("TODAS");
        setSearchQuery("");
        showToast(`Pergaminho desdobrado: Edição ${found.number}`);
      }
    } catch {
      showToast("Não foi possível carregar a edição selecionada.");
    } finally {
      setLoadingEdition(false);
    }
  };

  const articles = useMemo(() => edition?.articles ?? [], [edition]);

  const categories = useMemo(() => {
    const set = new Set<string>(["TODAS"]);
    for (const a of articles) {
      if (a.category) set.add(a.category);
    }
    return Array.from(set);
  }, [articles]);

  const isFiltering =
    searchQuery.trim().length > 0 || activeCategory !== "TODAS";

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const catMatch =
        activeCategory === "TODAS" || a.category === activeCategory;
      const textMatch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        (a.subtitle || "").toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [articles, searchQuery, activeCategory]);

  // Editorial Slots Mapping (when not filtering)
  const heroArticle = useMemo(
    () => articles.find((a) => a.slot === "HERO") || articles[0] || null,
    [articles]
  );
  const featuredArticles = useMemo(
    () => articles.filter((a) => a.slot === "FEATURED"),
    [articles]
  );
  const promoTicket = useMemo(
    () => articles.find((a) => a.slot === "PROMO_TICKET") || null,
    [articles]
  );
  const smallGridArticles = useMemo(
    () => articles.filter((a) => a.slot === "GRID_SMALL"),
    [articles]
  );
  const wideFeatures = useMemo(
    () => articles.filter((a) => a.slot === "WIDE_FEATURE"),
    [articles]
  );
  const houseArticles = useMemo(
    () => articles.filter((a) => a.slot === "HOUSE_NEWS"),
    [articles]
  );
  const sidebarMain = useMemo(
    () => articles.find((a) => a.slot === "SIDEBAR_MAIN") || null,
    [articles]
  );
  const sidebarItems = useMemo(
    () => articles.filter((a) => a.slot === "SIDEBAR_ITEM"),
    [articles]
  );
  const sidebarWanted = useMemo(
    () => articles.find((a) => a.slot === "SIDEBAR_WANTED") || null,
    [articles]
  );

  const handleSelectHouse = (house: HouseKey, scrollToSection = false) => {
    setSelectedHouse(house);
    try {
      localStorage.setItem("profeta_selected_house", house);
    } catch {
      // ignore
    }
    const theme = HOGWARTS_HOUSE_THEMES[house];
    showToast(`${theme.crest} Cores e boletim da ${theme.name} ativados!`);
    if (scrollToSection && typeof document !== "undefined") {
      setTimeout(() => {
        document
          .getElementById("casas-hogwarts")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  };

  const handleOpenSubscribe = (presetHouseName?: string) => {
    setSubscribeHousePreset(presetHouseName || activeHouseTheme.name);
    setSubscribeOpen(true);
  };

  const handleSubscribeSuccess = (delta: number, chosenHouseName: string) => {
    if (delta > 0) setSubscriberCount((c) => c + delta);
    const mapped = mapHouseNameToKey(chosenHouseName);
    if (mapped) {
      setRegisteredHouse(mapped);
      setSelectedHouse(mapped);
      try {
        localStorage.setItem("profeta_registered_house", mapped);
        localStorage.setItem("profeta_selected_house", mapped);
      } catch {
        // ignore
      }
      const theme = HOGWARTS_HOUSE_THEMES[mapped];
      showToast(
        `${theme.crest} Bem-vindo à ${theme.name}! Seu boletim exclusivo da Casa foi desbloqueado.`
      );
      setTimeout(() => {
        document
          .getElementById("casas-hogwarts")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 450);
    }
  };

  const handleShare = (article: ArticleDTO) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(
        `${article.title} — O Profeta Diário (${window.location.href})`
      );
      showToast("Link encantado copiado para a área de transferência!");
    }
  };

  if (!edition) {
    return (
      <div className="parchment-shell flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <h1 className="font-masthead text-4xl font-black">O Profeta Diário</h1>
        <p className="mt-3 max-w-md font-body text-lg">
          Uma nova edição encantada está sendo preparada pelas prensas mágicas
          do Beco Diagonal. Volte em instantes!
        </p>
      </div>
    );
  }

  return (
    <div
      className={`parchment-shell paper-grain relative min-h-screen pb-20 ${
        isNox ? "theme-nox" : ""
      }`}
    >
      {/* Magical Floating Particles, Wand Light & Golden Snitch */}
      <MagicalEffects
        wandEnabled={wandEnabled}
        isNox={isNox}
        onSnitchCatch={() =>
          showToast(
            "✨ Pomo de Ouro capturado! +150 pontos para a sua Casa de Hogwarts!"
          )
        }
      />

      {/* Masthead & Breaking Ticker */}
      <NewspaperMasthead
        edition={edition}
        editions={editions}
        subscriberCount={subscriberCount}
        isNox={isNox}
        wandEnabled={wandEnabled}
        onToggleNox={() => setIsNox((v) => !v)}
        onToggleWand={() => setWandEnabled((v) => !v)}
        onOpenSubscribe={() => handleOpenSubscribe()}
        onSelectEdition={handleSelectEdition}
      />

      {/* Dynamic Active Hogwarts House Ribbon */}
      <div
        style={{
          background: activeHouseTheme.ribbonBg,
          borderColor: activeHouseTheme.borderColor,
        }}
        className="relative z-20 border-y text-white shadow-md transition-all duration-500"
      >
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-3 py-1.5 sm:px-6">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-base leading-none">
              {activeHouseTheme.crest}
            </span>
            <span className="font-meta text-[10px] font-bold uppercase tracking-[0.18em]">
              Casa Ativa:{" "}
              <strong style={{ color: activeHouseTheme.accentText }}>
                {activeHouseTheme.name}
              </strong>
            </span>
            <span className="hidden text-white/40 md:inline">•</span>
            <span className="hidden font-body text-xs italic text-white/85 md:inline">
              “{activeHouseTheme.motto}”
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {HOUSE_LIST.map((h) => {
              const active = h.key === selectedHouse;
              return (
                <button
                  key={h.key}
                  type="button"
                  onClick={() => handleSelectHouse(h.key, true)}
                  title={`Ativar cores e notícias da ${h.name}`}
                  style={
                    active
                      ? {
                          borderColor: h.borderColor,
                          backgroundColor: "rgba(0,0,0,0.45)",
                        }
                      : undefined
                  }
                  className={`inline-flex cursor-pointer items-center gap-1 border px-2 py-0.5 font-meta text-[10px] font-bold uppercase tracking-wider transition-all ${
                    active
                      ? "text-white shadow-xs"
                      : "border-white/20 bg-black/15 text-white/80 hover:border-white/50 hover:text-white"
                  }`}
                >
                  <span>{h.crest}</span>
                  <span className="hidden sm:inline">{h.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Broadsheet Container */}
      <main className="relative z-10 mx-auto max-w-[1320px] px-2.5 pt-3 sm:px-6">
        <motion.div
          key={edition.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: loadingEdition ? 0.5 : 1, y: 0 }}
          transition={{ duration: 0.55 }}
          style={{
            borderTop: `4px solid ${activeHouseTheme.primary}`,
            boxShadow: `0 24px 64px -14px ${activeHouseTheme.glowColor}, 0 0 0 1px var(--rule-soft)`,
          }}
          className="broadsheet-page px-4 py-6 sm:px-8 sm:py-8 lg:px-9"
        >
          {/* Editorial Filter & Search Bar */}
          <div className="mb-6 flex flex-col gap-3 border-b border-[var(--rule-soft)] pb-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] transition-all font-meta ${
                      active
                        ? "border-[var(--rule)] bg-[var(--ink)] text-[var(--paper-card)]"
                        : "border-[var(--rule-soft)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--rule)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {cat.replace("_", " ")}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar nesta edição..."
                className="w-full border border-[var(--rule-soft)] bg-[var(--paper-surface)]/70 py-1.5 pl-8 pr-7 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--gold)] focus:outline-none font-body"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Limpar busca"
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {isFiltering ? (
            /* Filtered Archive View */
            <section className="py-2">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-headline text-2xl font-bold italic">
                  Resultados encontrados ({filteredArticles.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("TODAS");
                  }}
                  className="cursor-pointer text-xs font-bold uppercase tracking-widest text-[var(--gold)] underline font-meta"
                >
                  Ver capa completa
                </button>
              </div>

              {filteredArticles.length === 0 ? (
                <div className="border border-dashed border-[var(--rule-soft)] py-16 text-center font-body text-lg italic text-[var(--ink-muted)]">
                  Nenhuma matéria corresponde ao feitiço de busca informado.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredArticles.map((art) => (
                    <article
                      key={art.id}
                      onClick={() => setSelectedArticle(art)}
                      className="group flex cursor-pointer flex-col justify-between border border-[var(--rule-soft)] bg-[var(--paper-surface)]/45 p-4 transition-all hover:border-[var(--rule)] hover:shadow-lg"
                    >
                      <div>
                        {art.imageUrl && (
                          <div className="mb-3">
                            <AnimatedPhotoFrame
                              src={art.imageUrl}
                              alt={art.title}
                              isAnimated={art.isAnimated}
                              aspectClass="aspect-[16/10]"
                            />
                          </div>
                        )}
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)] font-meta">
                          {art.category.replace("_", " ")}
                        </span>
                        <h3 className="mt-1 font-headline text-xl font-bold leading-snug group-hover:underline">
                          {art.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-left text-pretty text-base leading-relaxed text-[var(--ink-soft)] font-body">
                          {art.excerpt}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-[var(--ink)] font-meta">
                        <BookOpen className="h-3.5 w-3.5 text-[var(--gold)]" />
                        Ler matéria completa
                      </span>
                    </article>
                  ))}
                </div>
              )}
            </section>
          ) : (
            /* AUTHENTIC BROADSHEET FRONT PAGE GRID */
            <div className="space-y-8">
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
              {/* LEFT / MAIN BROADSHEET AREA */}
              <div className="flex flex-col justify-between space-y-7 lg:col-span-8 xl:col-span-9">
                {/* 1. HERO MANCHETE */}
                {heroArticle && (
                  <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    onClick={() => setSelectedArticle(heroArticle)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedArticle(heroArticle);
                      }
                    }}
                    className="group cursor-pointer border-b-2 border-[var(--rule)] pb-7"
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 bg-[var(--ink)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--paper-card)] font-meta">
                        <Sparkles className="h-3 w-3 text-amber-300" />
                        {heroArticle.badgeText || "EXCLUSIVO • CAPA"}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] font-meta">
                        Por {heroArticle.author}
                      </span>
                    </div>

                    <h2 className="font-headline text-3xl font-black italic leading-[1.08] tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--gold)] sm:text-4xl lg:text-[2.85rem]">
                      {heroArticle.title}
                    </h2>

                    {heroArticle.subtitle && (
                      <p className="mt-2.5 max-w-4xl text-lg italic leading-snug text-[var(--ink-soft)] sm:text-[1.2rem] font-body">
                        {heroArticle.subtitle}
                      </p>
                    )}

                    {/* Balanced Editorial Hero Grid: Comfortable single reading column + Photo & Pull-Quote */}
                    <div className="mt-5 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                      {/* Left: Wide Comfortable Reading Column (Zero Squeezed Lines) */}
                      <div className="flex flex-col justify-between lg:col-span-6">
                        <div className="space-y-3.5 text-left text-pretty text-[1.08rem] leading-[1.64] text-[var(--ink)] font-body">
                          <p className="drop-cap">{heroArticle.excerpt}</p>
                          {heroArticle.content
                            .split(/\n\s*\n/)
                            .slice(1, 2)
                            .map((secondPara, idx) => (
                              <p key={idx} className="text-[var(--ink-soft)]">
                                {secondPara}
                              </p>
                            ))}
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[var(--rule-soft)] pt-3">
                          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink)] transition-colors group-hover:text-[var(--gold)] font-meta">
                            <BookOpen className="h-3.5 w-3.5 text-[var(--gold)]" />
                            Continuar leitura na página interna →
                          </span>
                        </div>
                      </div>

                      {/* Right: Moving Photograph + Editorial Pull-Quote (Zero Dead Space) */}
                      {heroArticle.imageUrl && (
                        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
                          <AnimatedPhotoFrame
                            src={heroArticle.imageUrl}
                            alt={heroArticle.title}
                            caption={heroArticle.imageCaption}
                            isAnimated={heroArticle.isAnimated}
                            aspectClass="aspect-[16/10]"
                          />

                          {/* Editorial Pull-Quote Box filling visual balance */}
                          <blockquote className="border-y-2 border-[var(--rule)] bg-[var(--paper-surface)]/75 px-4 py-3.5">
                            <p className="font-headline text-base italic leading-snug text-[var(--ink)] sm:text-[1.05rem]">
                              “A história do nosso mundo não terminou na Batalha de
                              Hogwarts; ela apenas mudou de mãos para uma nova
                              geração de bruxos.”
                            </p>
                            <footer className="mt-2 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                              ✦ Ministra Hermione Granger • Ministério da Magia
                            </footer>
                          </blockquote>
                        </div>
                      )}
                    </div>
                  </motion.section>
                )}

                {/* 2. FEATURED SPREAD + HOGWARTS EXPRESS TICKET */}
                {(featuredArticles.length > 0 || promoTicket) && (
                  <section className="grid grid-cols-1 items-stretch gap-6 border-b-2 border-[var(--rule)] pb-7 md:grid-cols-12">
                    {/* Featured Story */}
                    <div
                      className={
                        promoTicket
                          ? "flex flex-col justify-between md:col-span-7 xl:col-span-8"
                          : "md:col-span-12"
                      }
                    >
                      {featuredArticles.map((art) => (
                        <article
                          key={art.id}
                          onClick={() => setSelectedArticle(art)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedArticle(art);
                            }
                          }}
                          className="group flex h-full cursor-pointer flex-col justify-between"
                        >
                          <div>
                            {art.imageUrl && (
                              <div className="mb-4">
                                <AnimatedPhotoFrame
                                  src={art.imageUrl}
                                  alt={art.title}
                                  caption={art.imageCaption}
                                  isAnimated={art.isAnimated}
                                  aspectClass="aspect-[16/9]"
                                />
                              </div>
                            )}

                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--gold)] font-meta">
                              <span>{art.badgeText || art.category}</span>
                              <span>•</span>
                              <span className="text-[var(--ink-muted)]">
                                {art.author}
                              </span>
                            </div>

                            <h3 className="mt-1 inline-block font-headline text-2xl font-extrabold leading-tight transition-colors group-hover:bg-[var(--ink)] group-hover:px-2 group-hover:text-[var(--paper-card)] sm:text-3xl">
                              {art.title}
                            </h3>

                            <div className="news-columns-2 mt-3 text-left text-pretty text-[1.04rem] leading-[1.6] text-[var(--ink-soft)] font-body">
                              <p>{art.excerpt}</p>
                              {art.content
                                .split(/\n\s*\n/)
                                .slice(1, 3)
                                .map((p, i) => (
                                  <p key={i} className="mt-3">
                                    {p}
                                  </p>
                                ))}
                            </div>
                          </div>

                          <div className="mt-4 border-t border-[var(--rule-soft)] pt-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)] group-hover:text-[var(--gold)] font-meta">
                            Ler reportagem completa de Hogwarts →
                          </div>
                        </article>
                      ))}
                    </div>

                    {/* Gilded Hogwarts Express Ticket */}
                    {promoTicket && (
                      <div className="md:col-span-5 xl:col-span-4">
                        <HogwartsTicketCard
                          article={promoTicket}
                          onSelect={setSelectedArticle}
                        />
                      </div>
                    )}
                  </section>
                )}

                {/* 2.5. DYNAMIC HOGWARTS HOUSES GAZETTE HUB */}
                <HogwartsHouseHub
                  selectedHouse={selectedHouse}
                  registeredHouse={registeredHouse}
                  houseArticles={houseArticles}
                  onSelectHouse={(h) => handleSelectHouse(h, false)}
                  onSelectArticle={setSelectedArticle}
                  onOpenSubscribe={(houseName) => handleOpenSubscribe(houseName)}
                />

                {/* 3. SMALL BORDERED NEWSPAPER COLUMNS (Gringotts, Olivaras, Hogsmeade...) */}
                {smallGridArticles.length > 0 && (
                  <section className="grid grid-cols-1 divide-y divide-[var(--rule-soft)] border-b-2 border-[var(--rule)] pb-7 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {smallGridArticles.map((art, index) => (
                      <article
                        key={art.id}
                        onClick={() => setSelectedArticle(art)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedArticle(art);
                          }
                        }}
                        className={`group flex cursor-pointer flex-col justify-between py-4 sm:py-1 ${
                          index === 0
                            ? "sm:pr-5"
                            : index === smallGridArticles.length - 1
                              ? "sm:pl-5"
                              : "sm:px-5"
                        }`}
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--gold)] font-meta">
                            ✦ {art.badgeText || art.category.replace("_", " ")}
                          </span>
                          <h4 className="mt-1 font-headline text-xl font-extrabold leading-snug transition-colors group-hover:bg-[var(--ink)] group-hover:px-1.5 group-hover:text-[var(--paper-card)]">
                            {art.title}
                          </h4>
                          {art.subtitle && (
                            <p className="mt-0.5 text-sm italic text-[var(--ink-muted)] font-body">
                              {art.subtitle}
                            </p>
                          )}
                          <p className="mt-2.5 text-left text-pretty text-[1rem] leading-[1.58] text-[var(--ink-soft)] font-body">
                            {art.excerpt}
                          </p>
                        </div>
                        <span className="mt-4 inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)] group-hover:text-[var(--gold)] font-meta">
                          Ler nota →
                        </span>
                      </article>
                    ))}
                  </section>
                )}

                {/* 4. WIDE SPECIAL FEATURE (Festival de Hogsmeade + Cobertura Especial) */}
                {wideFeatures.map((art) => (
                  <section
                    key={art.id}
                    onClick={() => setSelectedArticle(art)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedArticle(art);
                      }
                    }}
                    className="group grid cursor-pointer grid-cols-1 items-center gap-6 pb-2 md:grid-cols-12"
                  >
                    <div className="md:col-span-5">
                      <div className="mb-3 flex items-center gap-2.5">
                        <img
                          src={withBasePath("/media/icon-harry-potter.webp")}
                          alt="Selo Profeta"
                          className={`h-10 w-10 object-contain ${
                            isNox ? "invert sepia" : "sepia-[0.4]"
                          }`}
                        />
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)] font-meta">
                            {art.badgeText || "COMUNICADO OFICIAL"}
                          </span>
                          <span className="text-xs italic text-[var(--ink-muted)] font-body">
                            {art.author}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-headline text-2xl font-black leading-tight transition-colors group-hover:text-[var(--gold)]">
                        {art.title}
                      </h3>
                      <p className="mt-2.5 text-left text-pretty text-base leading-relaxed text-[var(--ink-soft)] font-body">
                        {art.excerpt}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ink)] group-hover:text-[var(--gold)] font-meta">
                        Ver cobertura completa →
                      </span>
                    </div>

                    {art.imageUrl && (
                      <div className="md:col-span-7">
                        <AnimatedPhotoFrame
                          src={art.imageUrl}
                          alt={art.title}
                          caption={art.imageCaption}
                          isAnimated={art.isAnimated}
                          aspectClass="aspect-[16/9]"
                        />
                      </div>
                    )}
                  </section>
                ))}

              </div>

              {/* RIGHT SIDEBAR — MEMORIAL DOS GRANDES NOMES & HISTÓRIA BRUXA */}
              <aside className="flex flex-col justify-between border-t-2 border-[var(--rule)] pt-7 lg:col-span-4 lg:border-l-2 lg:border-t-0 lg:pl-6 lg:pt-0 xl:col-span-3">
                <div>
                <div className="mb-4 border-b-2 border-[var(--rule)] pb-3 text-center">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--crimson)] font-meta">
                    ✦ Memorial Histórico ✦
                  </span>
                  <h3 className="mt-1 font-headline text-2xl font-black italic leading-tight text-[var(--ink)]">
                    Grandes Nomes da História Bruxa
                  </h3>
                  <p className="mt-1 font-body text-xs italic text-[var(--ink-muted)]">
                    “Aqueles que nos amam nunca nos deixam de verdade.”
                  </p>
                </div>

                {/* Enchanted Celestial Memorial Card (Sirius Black & Hall of Legends) */}
                {sidebarMain && (
                  <MemorialCard
                    article={sidebarMain}
                    onSelect={setSelectedArticle}
                  />
                )}

                {/* Sidebar Historical Chronicles */}
                <div className="mt-6 space-y-4">
                  {sidebarItems.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => setSelectedArticle(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedArticle(item);
                        }
                      }}
                      className="group cursor-pointer border border-[var(--rule-soft)] border-l-[3px] border-l-[var(--gold)] bg-[var(--paper-surface)]/55 p-4 transition-all hover:border-[var(--rule)] hover:bg-[var(--paper-surface)] hover:shadow-md"
                    >
                      <span className="font-meta text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">
                        ✦ {item.badgeText || "CRÔNICA HISTÓRICA"}
                      </span>
                      <h5 className="mt-1 font-headline text-lg font-extrabold leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--crimson)]">
                        {item.title}
                      </h5>
                      <p className="mt-2 text-left text-pretty text-[0.96rem] leading-[1.58] text-[var(--ink-soft)] font-body">
                        {item.excerpt}
                      </p>
                      <span className="mt-2.5 inline-block font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)] group-hover:text-[var(--gold)]">
                        Ler crônica →
                      </span>
                    </article>
                  ))}
                </div>

                {/* Animated Azkaban War Archive Poster */}
                {sidebarWanted && (
                  <WantedPosterCard
                    article={sidebarWanted}
                    onSelect={setSelectedArticle}
                  />
                )}
                </div>

                {/* Wizarding Recipe & Newspaper Comic Strip */}
                <SidebarExtras />
              </aside>
            </div>

            {/* FULL-WIDTH BROADSHEET LOWER BAND (Closes Both Columns Flush — Zero Empty Space!) */}
            <div className="double-rule-top space-y-8 pt-8">
              {/* 5. FULL-WIDTH OWL POST CLIPPING COUPON */}
              <section className="relative overflow-hidden border-2 border-dashed border-[var(--rule)] bg-[var(--paper-surface)]/80 p-5 sm:p-7">
                <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="max-w-2xl">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--crimson)] font-meta">
                      <Mail className="h-3.5 w-3.5" /> Recorte Oficial • Correio Coruja
                    </p>
                    <h3 className="mt-1 font-masthead text-2xl font-black text-[var(--ink)] sm:text-3xl">
                      Receba O Profeta Diário Sempre Atualizado
                    </h3>
                    <p className="mt-1.5 text-base leading-snug text-[var(--ink-soft)] font-body">
                      Cadastre seu nome e sua Casa de Hogwarts para receber as
                      novas edições, descobertas do Ministério e boletins
                      urgentes direto por coruja.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenSubscribe()}
                    className="wax-seal shrink-0 cursor-pointer border border-amber-300/60 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-100 transition-transform hover:scale-[1.03] font-meta"
                  >
                    ✦ Assinar Agora ✦
                  </button>
                </div>
              </section>

              {/* 6. FULL-WIDTH WIZARDING SPONSORS, DIAGON ALLEY ADS & PUBLIC AGENCIES */}
              <WizardingSponsorsSection />
            </div>
            </div>
          )}

          {/* Broadsheet Colophon Footer */}
          <footer className="double-rule-top mt-10 pt-5 text-center text-xs text-[var(--ink-muted)]">
            <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
              <p className="font-meta uppercase tracking-[0.16em]">
                © {new Date().getFullYear()} O Profeta Diário • Projeto de Fã para Fã
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-meta uppercase tracking-[0.13em]">
                <button
                  type="button"
                  onClick={() => setWelcomeOpen(true)}
                  className="cursor-pointer underline decoration-dotted underline-offset-4 hover:text-[var(--ink)]"
                >
                  Carta de Boas-Vindas
                </button>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => setSubscribeOpen(true)}
                  className="cursor-pointer underline decoration-dotted underline-offset-4 hover:text-[var(--ink)]"
                >
                  Correio Coruja
                </button>
                <span>•</span>
                <Link
                  href="/privacidade"
                  className="underline decoration-dotted underline-offset-4 hover:text-[var(--ink)]"
                >
                  Política de Privacidade
                </Link>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => setCookieBannerVisible(true)}
                  className="cursor-pointer underline decoration-dotted underline-offset-4 hover:text-[var(--ink)]"
                >
                  Cookies
                </button>
              </div>
            </div>
            <p className="mt-3 text-[11px] italic font-body">
              Impresso por prensas encantadas • Edição {edition.number} —{" "}
              {edition.title} • Criação independente feita por fãs sem vínculo com
              publicações oficiais.
            </p>
          </footer>
        </motion.div>
      </main>

      {/* Floating Bottom-Right Wax Seal Subscribe Button */}
      <motion.button
        type="button"
        onClick={() => setSubscribeOpen(true)}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Abrir modal de assinatura do Correio Coruja"
        className="wax-seal fixed bottom-5 right-5 z-40 flex cursor-pointer items-center gap-2 rounded-full border-2 border-amber-300/65 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-amber-100 font-meta"
      >
        <Feather className="h-4 w-4 text-amber-200" />
        <span className="hidden sm:inline">Assinar Jornal</span>
      </motion.button>

      {/* Magical Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 border border-amber-300/60 bg-[#1a130e]/95 px-5 py-2.5 text-center text-xs font-semibold tracking-wider text-amber-100 shadow-2xl backdrop-blur-xs font-meta"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Owl Post Subscription Modal */}
      <SubscribeModal
        open={subscribeOpen}
        initialHouse={subscribeHousePreset}
        onClose={() => setSubscribeOpen(false)}
        onSuccess={handleSubscribeSuccess}
      />

      {/* Full Article Parchment Reader Modal */}
      <ArticleReaderModal
        article={selectedArticle}
        editionNumber={edition.number}
        dateLabel={edition.dateLabel}
        onClose={() => setSelectedArticle(null)}
        onOpenSubscribe={() => setSubscribeOpen(true)}
        onShare={handleShare}
      />

      {/* Hogwarts Welcome Letter Modal (First Visit + Re-openable from Footer) */}
      <HogwartsWelcomeModal open={welcomeOpen} onClose={handleCloseWelcome} />

      {/* Cookie Consent & Privacy Preferences Banner */}
      <CookieConsentBanner
        visible={cookieBannerVisible && !welcomeOpen}
        initialPreferences={allowPrefCookies || true}
        onSave={handleSaveCookies}
      />
    </div>
  );
}
