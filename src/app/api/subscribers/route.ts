import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { subscriberSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const subscribers = await prisma.subscriber.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ subscribers });
  } catch (error) {
    console.error("GET /api/subscribers error:", error);
    return NextResponse.json(
      { error: "Erro ao listar assinantes." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = subscriberSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dados inválidos." },
        { status: 400 }
      );
    }

    const { name, email, house, owlDeliveryTime, frequency } = parsed.data;

    const existing = await prisma.subscriber.findUnique({
      where: { email },
    });

    if (existing) {
      const updated = await prisma.subscriber.update({
        where: { email },
        data: { name, house, owlDeliveryTime, frequency, active: true },
      });
      return NextResponse.json({
        subscriber: updated,
        alreadySubscribed: true,
        message:
          "Sua assinatura do Correio Coruja já estava ativa e foi atualizada com sucesso!",
      });
    }

    const randomCode = crypto.randomInt(1000, 9999);
    const certificateCode = `PD-${new Date().getFullYear()}-${randomCode}`;

    const subscriber = await prisma.subscriber.create({
      data: {
        name,
        email,
        house,
        owlDeliveryTime,
        frequency,
        certificateCode,
      },
    });

    return NextResponse.json(
      {
        subscriber,
        alreadySubscribed: false,
        message:
          "Coruja despachada! Sua assinatura encantada foi selada oficialmente.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/subscribers error:", error);
    return NextResponse.json(
      { error: "Não foi possível registrar sua assinatura mágica." },
      { status: 500 }
    );
  }
}
