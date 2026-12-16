export type ArticleSlot =
  | "HERO"
  | "FEATURED"
  | "PROMO_TICKET"
  | "GRID_SMALL"
  | "WIDE_FEATURE"
  | "HOUSE_NEWS"
  | "SIDEBAR_MAIN"
  | "SIDEBAR_ITEM"
  | "SIDEBAR_WANTED";

export interface ArticleDTO {
  id: string;
  editionId: string;
  slug: string;
  title: string;
  subtitle: string | null;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  slot: ArticleSlot;
  imageUrl: string | null;
  imageCaption: string | null;
  badgeText: string | null;
  isAnimated: boolean;
  order: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EditionDTO {
  id: string;
  number: string;
  title: string;
  dateLabel: string;
  subtitle: string;
  priceLabel: string;
  weatherLabel: string;
  tickerText: string;
  isCurrent: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  articles?: ArticleDTO[];
  _count?: {
    articles: number;
  };
}

export interface SubscriberDTO {
  id: string;
  name: string;
  email: string;
  house: string;
  owlDeliveryTime: string;
  frequency: string;
  certificateCode: string;
  active: boolean;
  createdAt: string;
}

export const SLOT_METADATA: Record<
  ArticleSlot,
  { label: string; description: string; color: string }
> = {
  HERO: {
    label: "Manchete Principal (Capa)",
    description: "Título gigante no topo + texto em 2 colunas + foto encantada principal",
    color: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  },
  FEATURED: {
    label: "Destaque Principal (Largo)",
    description: "Bloco em destaque com imagem animada e colunas de leitura abaixo da manchete",
    color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  },
  PROMO_TICKET: {
    label: "Anúncio / Bilhete Especial",
    description: "Cartão emoldurado dourado estilo bilhete do Expresso de Hogwarts",
    color: "bg-yellow-500/20 text-yellow-200 border-yellow-500/40",
  },
  GRID_SMALL: {
    label: "Coluna Curta (Grade Editorial)",
    description: "Notas rápidas com bordas tipográficas (ex: Gringotts, Olivaras, Hogsmeade)",
    color: "bg-sky-500/20 text-sky-300 border-sky-500/40",
  },
  WIDE_FEATURE: {
    label: "Especial Ilustrado (Rodapé)",
    description: "Cobertura especial com foto panorâmica e selo do jornal na faixa inferior",
    color: "bg-purple-500/20 text-purple-300 border-purple-500/40",
  },
  HOUSE_NEWS: {
    label: "Boletim das Casas de Hogwarts",
    description: "Aparece no bloco interativo da Casa escolhida (defina a Categoria como GRIFINORIA, SONSERINA, CORVINAL ou LUFA_LUFA)",
    color: "bg-indigo-500/20 text-indigo-200 border-indigo-400/40",
  },
  SIDEBAR_MAIN: {
    label: "Memorial dos Grandes Nomes (Topo Lateral)",
    description: "Cartão celestial com arco dourado, estrelas cintilantes, homenagem interativa de varinha e mural de lendas",
    color: "bg-rose-500/20 text-rose-300 border-rose-500/40",
  },
  SIDEBAR_ITEM: {
    label: "Dossiê Lateral — Nota",
    description: "Artigos históricos e notas na coluna direita com moldura editorial",
    color: "bg-zinc-500/20 text-zinc-200 border-zinc-500/40",
  },
  SIDEBAR_WANTED: {
    label: "Cartaz Histórico / Arquivo (Lateral)",
    description: "Cartaz emoldurado na base da coluna lateral com foto encantada e carimbo oficial do Ministério",
    color: "bg-red-500/20 text-red-300 border-red-500/40",
  },
};
