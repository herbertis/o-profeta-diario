import React from "react";
import { prisma } from "@/lib/prisma";
import type { ArticleSlot, EditionDTO } from "@/types/newspaper";
import { NewspaperClient } from "@/components/newspaper/NewspaperClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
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

  const allEditions = await prisma.edition.findMany({
    where: { published: true },
    orderBy: [{ isCurrent: "desc" }, { createdAt: "desc" }],
    select: {
      id: true,
      number: true,
      title: true,
      dateLabel: true,
    },
  });

  const subscriberCount = await prisma.subscriber.count({
    where: { active: true },
  });

  const serializedEdition: EditionDTO | null = edition
    ? {
        ...edition,
        createdAt: edition.createdAt.toISOString(),
        updatedAt: edition.updatedAt.toISOString(),
        articles: edition.articles.map((a) => ({
          ...a,
          slot: a.slot as ArticleSlot,
          createdAt: a.createdAt.toISOString(),
          updatedAt: a.updatedAt.toISOString(),
        })),
      }
    : null;

  return (
    <NewspaperClient
      initialEdition={serializedEdition}
      editions={allEditions}
      initialSubscriberCount={subscriberCount}
    />
  );
}
