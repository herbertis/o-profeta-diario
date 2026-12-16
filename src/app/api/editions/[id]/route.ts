import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { editionSchema } from "@/lib/validation";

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
    const parsed = editionSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dados inválidos." },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.isCurrent) {
      await prisma.edition.updateMany({
        where: { id: { not: id }, isCurrent: true },
        data: { isCurrent: false },
      });
    }

    const edition = await prisma.edition.update({
      where: { id },
      data,
      include: { _count: { select: { articles: true } } },
    });

    return NextResponse.json({ edition });
  } catch (error) {
    console.error("PATCH /api/editions/[id] error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar edição." },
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
    const total = await prisma.edition.count();
    if (total <= 1) {
      return NextResponse.json(
        { error: "Não é possível excluir a única edição do jornal." },
        { status: 400 }
      );
    }

    await prisma.edition.delete({ where: { id } });

    // Ensure at least one edition is marked current
    const hasCurrent = await prisma.edition.findFirst({
      where: { isCurrent: true },
    });
    if (!hasCurrent) {
      const latest = await prisma.edition.findFirst({
        orderBy: { createdAt: "desc" },
      });
      if (latest) {
        await prisma.edition.update({
          where: { id: latest.id },
          data: { isCurrent: true },
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/editions/[id] error:", error);
    return NextResponse.json(
      { error: "Erro ao excluir edição." },
      { status: 500 }
    );
  }
}
