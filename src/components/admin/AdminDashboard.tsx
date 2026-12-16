"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Feather,
  FileText,
  LogOut,
  Mail,
  Newspaper,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import {
  SLOT_METADATA,
  type ArticleDTO,
  type ArticleSlot,
  type EditionDTO,
  type SubscriberDTO,
} from "@/types/newspaper";
import { ArticleEditorModal } from "./ArticleEditorModal";

interface AdminDashboardProps {
  admin: { name: string; email: string; role: string };
  initialEditions: EditionDTO[];
  initialArticles: ArticleDTO[];
  initialSubscribers: SubscriberDTO[];
}

type TabKey = "articles" | "editions" | "subscribers";

export function AdminDashboard({
  admin,
  initialEditions,
  initialArticles,
  initialSubscribers,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("articles");
  const [editions, setEditions] = useState<EditionDTO[]>(initialEditions);
  const [articles, setArticles] = useState<ArticleDTO[]>(initialArticles);
  const [subscribers, setSubscribers] =
    useState<SubscriberDTO[]>(initialSubscribers);

  const [selectedEditionFilter, setSelectedEditionFilter] = useState<string>(
    initialEditions.find((e) => e.isCurrent)?.id || initialEditions[0]?.id || ""
  );
  const [articleSearch, setArticleSearch] = useState("");
  const [subSearch, setSubSearch] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  // Article Editor state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ArticleDTO | null>(null);

  // Edition form state
  const [editingEditionId, setEditingEditionId] = useState<string | null>(null);
  const [edNumber, setEdNumber] = useState("#002");
  const [edTitle, setEdTitle] = useState("");
  const [edDateLabel, setEdDateLabel] = useState("");
  const [edSubtitle, setEdSubtitle] = useState("Edição Matutina • Entrega por Coruja");
  const [edPriceLabel, setEdPriceLabel] = useState("5 Nuques");
  const [edWeatherLabel, setEdWeatherLabel] = useState(
    "Céu Encantado sobre Hogwarts • 16°C"
  );
  const [edTickerText, setEdTickerText] = useState(
    "BOLETIM DO MINISTÉRIO DA MAGIA: Nova edição de O Profeta Diário disponível agora!"
  );
  const [edIsCurrent, setEdIsCurrent] = useState(true);
  const [savingEdition, setSavingEdition] = useState(false);

  const publicSiteUrl =
    typeof window !== "undefined"
      ? `${window.location.protocol}//${window.location.host.replace(/^[^.]+\./, (m) => (window.location.hostname.includes(".") ? "" : m))}`
      : process.env.NEXT_PUBLIC_SITE_URL || "/";
  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback((c) => (c === msg ? null : c)), 3600);
  };

  const currentEdition = useMemo(
    () => editions.find((e) => e.isCurrent) || editions[0],
    [editions]
  );

  const filteredArticles = useMemo(() => {
    const q = articleSearch.trim().toLowerCase();
    return articles
      .filter((a) => {
        const edMatch =
          !selectedEditionFilter || a.editionId === selectedEditionFilter;
        const qMatch =
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.author.toLowerCase().includes(q) ||
          a.slot.toLowerCase().includes(q);
        return edMatch && qMatch;
      })
      .sort((a, b) => a.order - b.order);
  }, [articles, selectedEditionFilter, articleSearch]);

  const filteredSubscribers = useMemo(() => {
    const q = subSearch.trim().toLowerCase();
    return subscribers.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.house.toLowerCase().includes(q) ||
        s.certificateCode.toLowerCase().includes(q)
    );
  }, [subscribers, subSearch]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleTogglePublished = async (article: ArticleDTO) => {
    const res = await fetch(`/api/articles/${article.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !article.published }),
    });
    if (res.ok) {
      const { article: updated } = await res.json();
      setArticles((prev) =>
        prev.map((a) => (a.id === updated.id ? updated : a))
      );
      notify(
        updated.published
          ? "Matéria publicada no jornal!"
          : "Matéria movida para rascunho."
      );
    }
  };

  const handleDeleteArticle = async (article: ArticleDTO) => {
    if (!confirm(`Excluir a matéria "${article.title}"?`)) return;
    const res = await fetch(`/api/articles/${article.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setArticles((prev) => prev.filter((a) => a.id !== article.id));
      notify("Matéria removida com sucesso.");
    }
  };

  const handleEditEditionClick = (ed: EditionDTO) => {
    setEditingEditionId(ed.id);
    setEdNumber(ed.number);
    setEdTitle(ed.title);
    setEdDateLabel(ed.dateLabel);
    setEdSubtitle(ed.subtitle);
    setEdPriceLabel(ed.priceLabel);
    setEdWeatherLabel(ed.weatherLabel);
    setEdTickerText(ed.tickerText);
    setEdIsCurrent(ed.isCurrent);
  };

  const resetEditionForm = () => {
    setEditingEditionId(null);
    setEdNumber(`#00${editions.length + 1}`);
    setEdTitle("");
    setEdDateLabel("");
    setEdSubtitle("Edição Matutina • Entrega por Coruja");
    setEdPriceLabel("5 Nuques");
    setEdWeatherLabel("Céu Encantado sobre Hogwarts • 16°C");
    setEdTickerText(
      "BOLETIM DO MINISTÉRIO DA MAGIA: Nova edição de O Profeta Diário disponível!"
    );
    setEdIsCurrent(true);
  };

  const handleSaveEdition = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingEdition(true);
    try {
      const payload = {
        number: edNumber,
        title: edTitle,
        dateLabel: edDateLabel,
        subtitle: edSubtitle,
        priceLabel: edPriceLabel,
        weatherLabel: edWeatherLabel,
        tickerText: edTickerText,
        isCurrent: edIsCurrent,
        published: true,
      };
      const url = editingEditionId
        ? `/api/editions/${editingEditionId}`
        : "/api/editions";
      const method = editingEditionId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(`Erro: ${data.error || "Falha ao salvar edição"}`);
        return;
      }

      const saved: EditionDTO = data.edition;
      setEditions((prev) => {
        const next = editingEditionId
          ? prev.map((item) => (item.id === saved.id ? saved : item))
          : [saved, ...prev];
        return saved.isCurrent
          ? next.map((item) =>
              item.id === saved.id ? saved : { ...item, isCurrent: false }
            )
          : next;
      });
      notify(
        editingEditionId
          ? `Edição ${saved.number} atualizada!`
          : `Nova edição ${saved.number} criada!`
      );
      resetEditionForm();
    } finally {
      setSavingEdition(false);
    }
  };

  const handleSetCurrentEdition = async (id: string) => {
    const res = await fetch(`/api/editions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isCurrent: true }),
    });
    if (res.ok) {
      setEditions((prev) =>
        prev.map((e) => ({ ...e, isCurrent: e.id === id }))
      );
      notify("Edição principal do jornal atualizada no ar!");
    }
  };

  const handleDeleteSubscriber = async (sub: SubscriberDTO) => {
    if (!confirm(`Remover assinante ${sub.name} (${sub.email})?`)) return;
    const res = await fetch(`/api/subscribers/${sub.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setSubscribers((prev) => prev.filter((s) => s.id !== sub.id));
      notify("Assinante removido da lista do Correio Coruja.");
    }
  };

  const exportSubscribersCSV = () => {
    const header = [
      "Certificado",
      "Nome",
      "Email",
      "Casa",
      "Horario Coruja",
      "Frequencia",
      "Data Cadastro",
    ];
    const rows = subscribers.map((s) => [
      s.certificateCode,
      `"${s.name.replace(/"/g, '""')}"`,
      s.email,
      s.house,
      s.owlDeliveryTime,
      s.frequency,
      new Date(s.createdAt).toLocaleDateString("pt-BR"),
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `assinantes-profeta-diario-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="font-admin min-h-screen bg-[#110d0a] text-amber-50">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-amber-500/20 bg-[#17120e]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="wax-seal flex h-10 w-10 items-center justify-center rounded-full border border-amber-300/60">
              <Feather className="h-5 w-5 text-amber-100" />
            </div>
            <div>
              <h1 className="font-masthead text-lg font-black tracking-wide text-amber-100 sm:text-xl">
                Redação — O Profeta Diário
              </h1>
              <p className="text-xs text-amber-200/60">
                Logado como <strong className="text-amber-300">{admin.name}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={process.env.NEXT_PUBLIC_SITE_URL || publicSiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500 hover:text-black"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Ver Jornal ao Vivo
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-red-500/30 px-3 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-900/40"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Feedback Banner */}
        {feedback && (
          <div className="mb-5 flex items-center gap-2 border border-emerald-500/40 bg-emerald-950/60 px-4 py-3 text-sm text-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {feedback}
          </div>
        )}

        {/* KPI Cards */}
        <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="border border-amber-500/20 bg-[#191410] p-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-amber-200/60">
              <span>Edição no Ar</span>
              <Newspaper className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-2 font-masthead text-2xl font-black text-amber-100">
              {currentEdition?.number || "—"}
            </p>
            <p className="mt-0.5 truncate text-xs text-amber-200/60">
              {currentEdition?.dateLabel}
            </p>
          </div>

          <div className="border border-amber-500/20 bg-[#191410] p-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-amber-200/60">
              <span>Matérias Publicadas</span>
              <FileText className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 font-masthead text-2xl font-black text-amber-100">
              {articles.filter((a) => a.published).length}
              <span className="ml-1.5 text-sm font-normal text-amber-200/50">
                / {articles.length}
              </span>
            </p>
            <p className="mt-0.5 text-xs text-amber-200/60">
              em {editions.length} edição(ões)
            </p>
          </div>

          <div className="border border-amber-500/20 bg-[#191410] p-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-amber-200/60">
              <span>Assinantes Coruja</span>
              <Users className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-2 font-masthead text-2xl font-black text-amber-100">
              {subscribers.length}
            </p>
            <p className="mt-0.5 text-xs text-amber-200/60">
              entregas ativas
            </p>
          </div>

          <div className="border border-amber-500/20 bg-[#191410] p-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-amber-200/60">
              <span>Fotos Encantadas</span>
              <Sparkles className="h-4 w-4 text-amber-300" />
            </div>
            <p className="mt-2 font-masthead text-2xl font-black text-amber-100">
              {articles.filter((a) => a.isAnimated).length}
            </p>
            <p className="mt-0.5 text-xs text-amber-200/60">
              imagens com movimento
            </p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-amber-500/20 pb-3">
          <button
            type="button"
            onClick={() => setTab("articles")}
            className={`inline-flex cursor-pointer items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
              tab === "articles"
                ? "bg-amber-500 text-[#140e09]"
                : "border border-amber-500/25 text-amber-200 hover:bg-amber-500/10"
            }`}
          >
            <FileText className="h-4 w-4" />
            Matérias & Imagens ({articles.length})
          </button>

          <button
            type="button"
            onClick={() => setTab("editions")}
            className={`inline-flex cursor-pointer items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
              tab === "editions"
                ? "bg-amber-500 text-[#140e09]"
                : "border border-amber-500/25 text-amber-200 hover:bg-amber-500/10"
            }`}
          >
            <Newspaper className="h-4 w-4" />
            Edições & Cabeçalho ({editions.length})
          </button>

          <button
            type="button"
            onClick={() => setTab("subscribers")}
            className={`inline-flex cursor-pointer items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
              tab === "subscribers"
                ? "bg-amber-500 text-[#140e09]"
                : "border border-amber-500/25 text-amber-200 hover:bg-amber-500/10"
            }`}
          >
            <Mail className="h-4 w-4" />
            Assinantes Correio Coruja ({subscribers.length})
          </button>
        </div>

        {/* TAB 1: ARTICLES MANAGER */}
        {tab === "articles" && (
          <section className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <select
                  value={selectedEditionFilter}
                  onChange={(e) => setSelectedEditionFilter(e.target.value)}
                  className="cursor-pointer border border-amber-500/25 bg-[#191410] px-3 py-2 text-xs font-semibold text-amber-100 focus:border-amber-400 focus:outline-none"
                >
                  <option value="">Todas as Edições</option>
                  {editions.map((ed) => (
                    <option key={ed.id} value={ed.id}>
                      Edição {ed.number} {ed.isCurrent ? "(No Ar)" : ""}
                    </option>
                  ))}
                </select>

                <div className="relative flex-1 sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-amber-300/60" />
                  <input
                    type="text"
                    value={articleSearch}
                    onChange={(e) => setArticleSearch(e.target.value)}
                    placeholder="Buscar matéria ou autor..."
                    className="w-full border border-amber-500/25 bg-[#191410] py-2 pl-9 pr-3 text-xs text-amber-50 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingArticle(null);
                  setEditorOpen(true);
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 bg-amber-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#140e09] hover:bg-amber-400"
              >
                <Plus className="h-4 w-4" />
                Nova Matéria
              </button>
            </div>

            <div className="space-y-2.5">
              {filteredArticles.map((art) => {
                const slotMeta =
                  SLOT_METADATA[art.slot as ArticleSlot] ||
                  SLOT_METADATA.GRID_SMALL;
                return (
                  <div
                    key={art.id}
                    className="flex flex-col gap-4 border border-amber-500/20 bg-[#191410] p-4 transition-colors hover:border-amber-500/40 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="h-16 w-24 shrink-0 overflow-hidden border border-amber-500/25 bg-black/70">
                        {art.imageUrl ? (
                          <img
                            src={art.imageUrl}
                            alt={art.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] text-amber-200/40">
                            Texto
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${slotMeta.color}`}
                          >
                            {slotMeta.label}
                          </span>
                          <span className="text-[11px] text-amber-200/50">
                            Ordem #{art.order}
                          </span>
                          {art.isAnimated && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-amber-300">
                              <Sparkles className="h-3 w-3" /> Animada
                            </span>
                          )}
                          {!art.published && (
                            <span className="bg-zinc-700 px-1.5 py-0.5 text-[10px] font-bold uppercase text-zinc-200">
                              Rascunho
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 font-headline text-base font-bold text-amber-50">
                          {art.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-xs text-amber-200/65">
                          {art.author} • {art.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(art)}
                        title={
                          art.published
                            ? "Ocultar (mover para rascunho)"
                            : "Publicar no jornal"
                        }
                        className="cursor-pointer border border-amber-500/25 p-2 text-amber-200 hover:bg-amber-500/15"
                      >
                        {art.published ? (
                          <Eye className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <EyeOff className="h-4 w-4 text-zinc-400" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingArticle(art);
                          setEditorOpen(true);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500 hover:text-black"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(art)}
                        className="cursor-pointer border border-red-500/30 p-2 text-red-300 hover:bg-red-900/40"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredArticles.length === 0 && (
                <div className="border border-dashed border-amber-500/25 py-14 text-center text-sm text-amber-200/60">
                  Nenhuma matéria encontrada para este filtro.
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 2: EDITIONS & MASTHEAD SETTINGS */}
        {tab === "editions" && (
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* List of Editions */}
            <div className="space-y-3 lg:col-span-6">
              <h2 className="font-headline text-lg font-bold text-amber-100">
                Edições Cadastradas
              </h2>
              {editions.map((ed) => (
                <div
                  key={ed.id}
                  className={`border p-4 ${
                    ed.isCurrent
                      ? "border-amber-400 bg-amber-500/10"
                      : "border-amber-500/20 bg-[#191410]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-masthead text-lg font-black text-amber-200">
                          Edição {ed.number}
                        </span>
                        {ed.isCurrent && (
                          <span className="inline-flex items-center gap-1 bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase text-black">
                            <Star className="h-3 w-3" /> No Ar
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-semibold text-amber-50">
                        {ed.title}
                      </p>
                      <p className="text-xs text-amber-200/70">
                        {ed.dateLabel} • {ed.priceLabel} • {ed.weatherLabel}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {!ed.isCurrent && (
                        <button
                          type="button"
                          onClick={() => handleSetCurrentEdition(ed.id)}
                          className="cursor-pointer border border-amber-400/50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-300 hover:bg-amber-500 hover:text-black"
                        >
                          Colocar no Ar
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleEditEditionClick(ed)}
                        className="cursor-pointer border border-amber-500/30 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/15"
                      >
                        Editar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Create / Edit Edition Form */}
            <div className="border border-amber-500/25 bg-[#191410] p-5 lg:col-span-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-headline text-lg font-bold text-amber-100">
                  {editingEditionId
                    ? `Editando Edição ${edNumber}`
                    : "Criar Nova Edição do Jornal"}
                </h2>
                {editingEditionId && (
                  <button
                    type="button"
                    onClick={resetEditionForm}
                    className="cursor-pointer text-xs text-amber-300 underline"
                  >
                    + Nova Edição
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveEdition} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs text-amber-200/75">
                      Número *
                    </label>
                    <input
                      type="text"
                      required
                      value={edNumber}
                      onChange={(e) => setEdNumber(e.target.value)}
                      className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-amber-200/75">
                      Preço (Capa) *
                    </label>
                    <input
                      type="text"
                      required
                      value={edPriceLabel}
                      onChange={(e) => setEdPriceLabel(e.target.value)}
                      className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs text-amber-200/75">
                    Título da Edição *
                  </label>
                  <input
                    type="text"
                    required
                    value={edTitle}
                    onChange={(e) => setEdTitle(e.target.value)}
                    placeholder="Ex: Especial Copa Mundial de Quadribol"
                    className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-amber-200/75">
                    Data Exibida no Cabeçalho *
                  </label>
                  <input
                    type="text"
                    required
                    value={edDateLabel}
                    onChange={(e) => setEdDateLabel(e.target.value)}
                    placeholder="Ex: Sexta-Feira • 11 de Dezembro • 2026"
                    className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-amber-200/75">
                    Clima Mágico *
                  </label>
                  <input
                    type="text"
                    required
                    value={edWeatherLabel}
                    onChange={(e) => setEdWeatherLabel(e.target.value)}
                    className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-amber-200/75">
                    Faixa Animada “Coruja Urgente” (Topo) *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={edTickerText}
                    onChange={(e) => setEdTickerText(e.target.value)}
                    className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-amber-200">
                  <input
                    type="checkbox"
                    checked={edIsCurrent}
                    onChange={(e) => setEdIsCurrent(e.target.checked)}
                    className="accent-amber-500"
                  />
                  Definir como Edição Atual exibida na capa
                </label>

                <button
                  type="submit"
                  disabled={savingEdition}
                  className="w-full cursor-pointer bg-amber-500 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[#140e09] hover:bg-amber-400 disabled:opacity-60"
                >
                  {savingEdition
                    ? "Salvando Edição..."
                    : editingEditionId
                      ? "Atualizar Edição"
                      : "Publicar Nova Edição"}
                </button>
              </form>
            </div>
          </section>
        )}

        {/* TAB 3: SUBSCRIBERS */}
        {tab === "subscribers" && (
          <section className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-amber-300/60" />
                <input
                  type="text"
                  value={subSearch}
                  onChange={(e) => setSubSearch(e.target.value)}
                  placeholder="Buscar por nome, e-mail, casa ou selo..."
                  className="w-full border border-amber-500/25 bg-[#191410] py-2 pl-9 pr-3 text-xs text-amber-50 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={exportSubscribersCSV}
                className="inline-flex cursor-pointer items-center justify-center gap-2 border border-amber-400/50 bg-amber-500/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-200 hover:bg-amber-500 hover:text-black"
              >
                <Download className="h-4 w-4" />
                Exportar CSV ({subscribers.length})
              </button>
            </div>

            <div className="overflow-x-auto border border-amber-500/20 bg-[#191410]">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="border-b border-amber-500/20 bg-[#130f0c] uppercase tracking-wider text-amber-300">
                  <tr>
                    <th className="px-4 py-3">Selo</th>
                    <th className="px-4 py-3">Assinante</th>
                    <th className="px-4 py-3">Casa</th>
                    <th className="px-4 py-3">Entrega Coruja</th>
                    <th className="px-4 py-3">Cadastro</th>
                    <th className="px-4 py-3 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-500/15">
                  {filteredSubscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-amber-500/5">
                      <td className="px-4 py-3 font-mono font-bold text-amber-300">
                        {sub.certificateCode}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-amber-50">
                          {sub.name}
                        </p>
                        <p className="text-amber-200/60">{sub.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-200">
                          {sub.house}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-amber-200/80">
                        {sub.owlDeliveryTime} • {sub.frequency}
                      </td>
                      <td className="px-4 py-3 text-amber-200/60">
                        {new Date(sub.createdAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteSubscriber(sub)}
                          className="cursor-pointer border border-red-500/30 p-1.5 text-red-300 hover:bg-red-900/40"
                          title="Remover assinante"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredSubscribers.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-10 text-center text-amber-200/60"
                      >
                        Nenhum assinante encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* Article Editor Modal */}
      <ArticleEditorModal
        open={editorOpen}
        article={editingArticle}
        editions={editions}
        defaultEditionId={
          selectedEditionFilter || currentEdition?.id || editions[0]?.id || ""
        }
        onClose={() => setEditorOpen(false)}
        onSaved={(saved, isNew) => {
          setArticles((prev) =>
            isNew
              ? [saved, ...prev]
              : prev.map((a) => (a.id === saved.id ? saved : a))
          );
          notify(
            isNew
              ? `Matéria "${saved.title}" publicada no jornal!`
              : `Matéria "${saved.title}" atualizada!`
          );
        }}
      />
    </div>
  );
}
