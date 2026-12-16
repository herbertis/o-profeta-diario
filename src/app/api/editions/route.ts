import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { editionSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const editions = await prisma.edition.findMany({
      orderBy: [{ isCurrent: "desc" }, { createdAt: "desc" }],
      include: {
        _count: {
          select: { articles: true },
        },
      },
    });
    return NextResponse.json({ editions });
  } catch (error) {
    console.error("GET /api/editions error:", error);
    return NextResponse.json(
      { error: "Erro ao listar edições." },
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
    const parsed = editionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dados inválidos." },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.isCurrent) {
      await prisma.edition.updateMany({
        where: { isCurrent: true },
        data: { isCurrent: false },
      });
    }

    const edition = await prisma.edition.create({
      data,
      include: { _count: { select: { articles: true } } },
    });

    return NextResponse.json({ edition }, { status: 201 });
  } catch (error) {
    console.error("POST /api/editions error:", error);
    return NextResponse.json(
      { error: "Erro ao criar edição." },
      { status: 500 }
    );
  }
}
