"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Image as ImageIcon,
  Loader2,
  Save,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import {
  SLOT_METADATA,
  type ArticleDTO,
  type ArticleSlot,
  type EditionDTO,
} from "@/types/newspaper";

interface ArticleEditorModalProps {
  open: boolean;
  article: ArticleDTO | null;
  editions: EditionDTO[];
  defaultEditionId: string;
  onClose: () => void;
  onSaved: (article: ArticleDTO, isNew: boolean) => void;
}

const CATEGORIES = [
  "MANCHETE",
  "HOGWARTS",
  "BECO_DIAGONAL",
  "EVENTOS",
  "MINISTERIO",
  "DOSSIE",
  "ANUNCIO",
  "GRIFINORIA",
  "SONSERINA",
  "CORVINAL",
  "LUFA_LUFA",
  "GERAL",
];

const SLOTS = Object.keys(SLOT_METADATA) as ArticleSlot[];

export function ArticleEditorModal({
  open,
  article,
  editions,
  defaultEditionId,
  onClose,
  onSaved,
}: ArticleEditorModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [editionId, setEditionId] = useState(defaultEditionId);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [author, setAuthor] = useState("Rita Skeeter");
  const [category, setCategory] = useState("GERAL");
  const [slot, setSlot] = useState<ArticleSlot>("GRID_SMALL");
  const [badgeText, setBadgeText] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageCaption, setImageCaption] = useState("");
  const [isAnimated, setIsAnimated] = useState(false);
  const [order, setOrder] = useState(10);
  const [published, setPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showGallery, setShowGallery] = useState(false);
  const [mediaItems, setMediaItems] = useState<
    { url: string; name: string; isAnimated: boolean }[]
  >([]);
  const [loadingGallery, setLoadingGallery] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setShowGallery(false);

    if (article) {
      setEditionId(article.editionId);
      setTitle(article.title);
      setSubtitle(article.subtitle || "");
      setAuthor(article.author);
      setCategory(article.category);
      setSlot(article.slot);
      setBadgeText(article.badgeText || "");
      setExcerpt(article.excerpt);
      setContent(article.content);
      setImageUrl(article.imageUrl || "");
      setImageCaption(article.imageCaption || "");
      setIsAnimated(article.isAnimated);
      setOrder(article.order);
      setPublished(article.published);
    } else {
      setEditionId(defaultEditionId);
      setTitle("");
      setSubtitle("");
      setAuthor("Rita Skeeter");
      setCategory("GERAL");
      setSlot("GRID_SMALL");
      setBadgeText("");
      setExcerpt("");
      setContent("");
      setImageUrl("");
      setImageCaption("");
      setIsAnimated(false);
      setOrder(10);
      setPublished(true);
    }
  }, [open, article, defaultEditionId]);

  const loadGallery = async () => {
    setShowGallery((prev) => !prev);
    if (mediaItems.length > 0) return;
    setLoadingGallery(true);
    try {
      const res = await fetch("/api/media");
      const data = await res.json();
      setMediaItems(data.items || []);
    } catch {
      // ignore
    } finally {
      setLoadingGallery(false);
    }
  };

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao enviar imagem.");
        return;
      }

      setImageUrl(data.url);
      if (data.isAnimated) setIsAnimated(true);
      setMediaItems((prev) => [
        { url: data.url, name: file.name, isAnimated: data.isAnimated },
        ...prev,
      ]);
    } catch {
      setError("Falha no upload da imagem.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        editionId,
        title,
        subtitle: subtitle || null,
        author,
        category,
        slot,
        badgeText: badgeText || null,
        excerpt,
        content,
        imageUrl: imageUrl || null,
        imageCaption: imageCaption || null,
        isAnimated,
        order: Number(order) || 0,
        published,
      };

      const url = article ? `/api/articles/${article.id}` : "/api/articles";
      const method = article ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Erro ao salvar matéria.");
        setSaving(false);
        return;
      }

      onSaved(data.article, !article);
      onClose();
    } catch {
      setError("Erro de rede ao salvar matéria.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden border border-amber-500/35 bg-[#191410] text-amber-50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/20 bg-[#130f0c] px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-400">
              {article ? "Editar Matéria Existente" : "Nova Matéria no Jornal"}
            </p>
            <h2 className="font-headline text-xl font-bold text-amber-50">
              {article ? article.title : "Compor Página de O Profeta Diário"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-amber-500/30 text-amber-200 hover:bg-amber-500 hover:text-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 space-y-5 overflow-y-auto p-6"
        >
          {error && (
            <div className="border border-red-500/50 bg-red-950/60 px-4 py-2.5 text-sm text-red-200">
              ⚠️ {error}
            </div>
          )}

          {/* Row 1: Title & Subtitle */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Título / Manchete *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Novo Torneio Tribruxo Anunciado em Hogwarts"
                className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Subtítulo / Linha Fina
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Resumo elegante exibido logo abaixo do título"
                className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Row 2: Edition, Slot, Category, Author */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Edição *
              </label>
              <select
                value={editionId}
                onChange={(e) => setEditionId(e.target.value)}
                className="w-full cursor-pointer border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
              >
                {editions.map((ed) => (
                  <option key={ed.id} value={ed.id}>
                    {ed.number} — {ed.title.slice(0, 26)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Posição na Página *
              </label>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value as ArticleSlot)}
                className="w-full cursor-pointer border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
              >
                {SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {SLOT_METADATA[s].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Categoria
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full cursor-pointer border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c.replace("_", " ")}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Autor / Colunista
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Slot Helper Banner */}
          <div className="border-l-2 border-amber-400 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200">
            <strong>Posição selecionada:</strong> {SLOT_METADATA[slot].label} —{" "}
            {SLOT_METADATA[slot].description}
          </div>

          {/* Image Upload & Media Gallery */}
          <div className="border border-amber-500/25 bg-[#14100c] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <ImageIcon className="h-4 w-4" />
                Fotografia ou GIF Encantado da Matéria
              </label>

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 bg-amber-500 px-3 py-1.5 text-xs font-bold text-[#140e09] hover:bg-amber-400 disabled:opacity-60"
                >
                  {uploading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  {uploading ? "Enviando..." : "Fazer Upload (JPG/PNG/GIF)"}
                </button>

                <button
                  type="button"
                  onClick={loadGallery}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-amber-500/40 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/15"
                >
                  Acervo do Jornal
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              <div className="space-y-3 md:col-span-8">
                <div>
                  <label className="mb-1 block text-[11px] text-amber-200/70">
                    URL da Imagem (preenchida automaticamente no upload)
                  </label>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="/media/harry-potter.gif ou /uploads/..."
                    className="w-full border border-amber-500/20 bg-[#120e0b] px-3 py-1.5 text-xs text-amber-50 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-amber-200/70">
                    Legenda da Fotografia
                  </label>
                  <input
                    type="text"
                    value={imageCaption}
                    onChange={(e) => setImageCaption(e.target.value)}
                    placeholder="Ex: Fotografia encantada capturada em Hogsmeade."
                    className="w-full border border-amber-500/20 bg-[#120e0b] px-3 py-1.5 text-xs text-amber-50 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-amber-200">
                  <input
                    type="checkbox"
                    checked={isAnimated}
                    onChange={(e) => setIsAnimated(e.target.checked)}
                    className="accent-amber-500"
                  />
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  Exibir selo “Foto Encantada” e movimento mágico contínuo
                </label>
              </div>

              {/* Live Thumbnail Preview */}
              <div className="md:col-span-4">
                <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-amber-500/30 bg-black/70">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt="Prévia"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-amber-200/40">
                      Sem imagem
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Built-in Media Picker */}
            {showGallery && (
              <div className="mt-4 border-t border-amber-500/20 pt-3">
                <p className="mb-2 text-xs font-semibold text-amber-300">
                  Clique em uma imagem ou GIF do acervo para selecionar:
                </p>
                {loadingGallery ? (
                  <p className="text-xs text-amber-200/60">
                    Carregando acervo...
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {mediaItems.map((m) => (
                      <button
                        key={m.url}
                        type="button"
                        onClick={() => {
                          setImageUrl(m.url);
                          setIsAnimated(m.isAnimated);
                          setShowGallery(false);
                        }}
                        className={`group relative aspect-square cursor-pointer overflow-hidden border ${
                          imageUrl === m.url
                            ? "border-amber-400 ring-2 ring-amber-400"
                            : "border-amber-500/25 hover:border-amber-400"
                        }`}
                      >
                        <img
                          src={m.url}
                          alt={m.name}
                          className="h-full w-full object-cover"
                        />
                        {m.isAnimated && (
                          <span className="absolute bottom-1 left-1 bg-black/80 px-1 text-[9px] font-bold text-amber-300">
                            GIF
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Excerpt & Full Content */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
              Chamada / Resumo na Capa do Jornal *
            </label>
            <textarea
              required
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Texto exibido diretamente nas colunas da capa do jornal..."
              className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
              Texto Completo da Matéria (Leitor Expandido) *
            </label>
            <textarea
              required
              rows={7}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Separe os parágrafos com uma linha em branco para formar colunas perfeitas no modo leitura..."
              className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm leading-relaxed text-amber-50 focus:border-amber-400 focus:outline-none"
            />
          </div>

          {/* Extra Meta: Badge, Order, Published */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Selo / Etiqueta (Opcional)
              </label>
              <input
                type="text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                placeholder="Ex: EXCLUSIVO, 50% OFF, AZKABAN 390"
                className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-amber-200/80">
                Ordem de Exibição
              </label>
              <input
                type="number"
                min={0}
                max={999}
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="w-full border border-amber-500/25 bg-[#120e0b] px-3 py-2 text-sm text-amber-50 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-amber-100">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 accent-amber-500"
                />
                Publicada no jornal
              </label>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-end gap-3 border-t border-amber-500/20 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer border border-amber-500/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-200 hover:bg-amber-500/10"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-2 bg-amber-500 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-[#140e09] hover:bg-amber-400 disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {saving ? "Salvando..." : "Salvar Matéria"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
