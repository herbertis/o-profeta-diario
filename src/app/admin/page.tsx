import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { ArticleSlot, EditionDTO, SubscriberDTO } from "@/types/newspaper";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [editions, articles, subscribers] = await Promise.all([
    prisma.edition.findMany({
      orderBy: [{ isCurrent: "desc" }, { createdAt: "desc" }],
      include: { _count: { select: { articles: true } } },
    }),
    prisma.article.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    }),
    prisma.subscriber.findMany({
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const serializedEditions: EditionDTO[] = editions.map((e) => ({
    ...e,
    createdAt: e.createdAt.toISOString(),
    updatedAt: e.updatedAt.toISOString(),
  }));

  const serializedArticles = articles.map((a) => ({
    ...a,
    slot: a.slot as ArticleSlot,
    createdAt: a.createdAt.toISOString(),
    updatedAt: a.updatedAt.toISOString(),
  }));

  const serializedSubscribers: SubscriberDTO[] = subscribers.map((s) => ({
    ...s,
    createdAt: s.createdAt.toISOString(),
  }));

  return (
    <AdminDashboard
      admin={{ name: session.name, email: session.email, role: session.role }}
      initialEditions={serializedEditions}
      initialArticles={serializedArticles}
      initialSubscribers={serializedSubscribers}
    />
  );
}
