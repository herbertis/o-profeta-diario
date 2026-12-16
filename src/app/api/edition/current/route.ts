import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    let edition = await prisma.edition.findFirst({
      where: { isCurrent: true, published: true },
      include: {
        articles: {
          where: { published: true },
          orderBy: [{ order: "asc" }, { createdAt: "asc" }],
        },
      },
    });

    if (!edition) {
      edition = await prisma.edition.findFirst({
        where: { published: true },
        orderBy: { createdAt: "desc" },
        include: {
          articles: {
            where: { published: true },
            orderBy: [{ order: "asc" }, { createdAt: "asc" }],
          },
        },
      });
    }

    const subscriberCount = await prisma.subscriber.count({
      where: { active: true },
    });

    return NextResponse.json({
      edition,
      subscriberCount,
    });
  } catch (error) {
    console.error("Error loading current edition:", error);
    return NextResponse.json(
      { error: "Erro ao carregar a edição atual." },
      { status: 500 }
    );
  }
}
