import { z } from "zod";

export const ARTICLE_SLOTS = [
  "HERO",
  "FEATURED",
  "PROMO_TICKET",
  "GRID_SMALL",
  "WIDE_FEATURE",
  "HOUSE_NEWS",
  "SIDEBAR_MAIN",
  "SIDEBAR_ITEM",
  "SIDEBAR_WANTED",
] as const;

export const ARTICLE_CATEGORIES = [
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
] as const;

export const HOGWARTS_HOUSES = [
  "Grifinória",
  "Sonserina",
  "Corvinal",
  "Lufa-Lufa",
  "Visitante / Sem Casa",
] as const;

export const editionSchema = z.object({
  number: z.string().min(1, "Número da edição é obrigatório").max(30),
  title: z.string().min(3, "Título da edição é obrigatório").max(160),
  dateLabel: z.string().min(3, "Data da edição é obrigatória").max(120),
  subtitle: z.string().min(2, "Subtítulo é obrigatório").max(160),
  priceLabel: z.string().min(1).max(40).default("5 Nuques"),
  weatherLabel: z.string().min(1).max(160).default("Névoa Encantada • 14°C"),
  tickerText: z.string().min(3).max(600),
  isCurrent: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
});

export const articleSchema = z.object({
  editionId: z.string().min(1, "Edição é obrigatória"),
  title: z.string().min(3, "Título deve ter ao menos 3 caracteres").max(200),
  subtitle: z.string().max(260).optional().nullable(),
  excerpt: z.string().min(10, "Resumo deve ter ao menos 10 caracteres").max(1500),
  content: z.string().min(10, "Texto da matéria é obrigatório").max(20000),
  author: z.string().min(2).max(100).default("Rita Skeeter"),
  category: z.string().min(2).max(50).default("GERAL"),
  slot: z.enum(ARTICLE_SLOTS).default("GRID_SMALL"),
  imageUrl: z.string().max(1000).optional().nullable(),
  imageCaption: z.string().max(300).optional().nullable(),
  badgeText: z.string().max(80).optional().nullable(),
  isAnimated: z.boolean().optional().default(false),
  order: z.coerce.number().int().min(0).max(999).default(0),
  published: z.boolean().optional().default(true),
});

export const subscriberSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome bruxo (mínimo 2 letras)")
    .max(100),
  email: z.string().trim().email("Informe um endereço de e-mail válido").toLowerCase(),
  house: z.enum(HOGWARTS_HOUSES).default("Grifinória"),
  owlDeliveryTime: z
    .enum(["Amanhecer", "Meio-dia", "Crepúsculo"])
    .default("Amanhecer"),
  frequency: z.enum(["DIARIO", "SEMANAL", "EDICAO_EXTRA"]).default("DIARIO"),
});

export const loginSchema = z.object({
  email: z.string().trim().email("E-mail inválido").toLowerCase(),
  password: z.string().min(4, "Senha inválida"),
});

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 70);
}
