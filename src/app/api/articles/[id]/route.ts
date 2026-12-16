import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { articleSchema } from "@/lib/validation";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = articleSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dados inválidos." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const article = await prisma.article.update({
      where: { id },
      data: {
        ...data,
        ...(data.imageUrl !== undefined
          ? { imageUrl: data.imageUrl?.trim() || null }
          : {}),
        ...(data.imageCaption !== undefined
          ? { imageCaption: data.imageCaption?.trim() || null }
          : {}),
        ...(data.subtitle !== undefined
          ? { subtitle: data.subtitle?.trim() || null }
          : {}),
        ...(data.badgeText !== undefined
          ? { badgeText: data.badgeText?.trim() || null }
          : {}),
      },
    });

    return NextResponse.json({ article });
  } catch (error) {
    console.error("PATCH /api/articles/[id] error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar matéria." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await prisma.article.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/articles/[id] error:", error);
    return NextResponse.json(
      { error: "Erro ao excluir matéria." },
      { status: 500 }
    );
  }
}
