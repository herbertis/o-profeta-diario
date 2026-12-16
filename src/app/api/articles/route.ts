import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { articleSchema, slugify } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const editionId = searchParams.get("editionId");
    const slot = searchParams.get("slot");
    const includeUnpublished = searchParams.get("all") === "true";

    const session = includeUnpublished ? await getAdminSession() : null;

    const articles = await prisma.article.findMany({
      where: {
        ...(editionId ? { editionId } : {}),
        ...(slot ? { slot } : {}),
        ...(session ? {} : { published: true }),
      },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ articles });
  } catch (error) {
    console.error("GET /api/articles error:", error);
    return NextResponse.json(
      { error: "Erro ao listar matérias." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = articleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dados inválidos." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const baseSlug = slugify(data.title) || "materia";
    const uniqueSlug = `${baseSlug}-${Date.now().toString(36)}`;

    const article = await prisma.article.create({
      data: {
        ...data,
        imageUrl: data.imageUrl?.trim() || null,
        imageCaption: data.imageCaption?.trim() || null,
        subtitle: data.subtitle?.trim() || null,
        badgeText: data.badgeText?.trim() || null,
        slug: uniqueSlug,
      },
    });

    return NextResponse.json({ article }, { status: 201 });
  } catch (error) {
    console.error("POST /api/articles error:", error);
    return NextResponse.json(
      { error: "Erro ao criar matéria." },
      { status: 500 }
    );
  }
}
