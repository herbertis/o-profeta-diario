import React from "react";
import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/teaser/ComingSoonPage";

export const metadata: Metadata = {
  title: "Em Breve — O Profeta Diário | oprofetadiario.com.br",
  description:
    "Algo mágico está sendo impresso nas prensas encantadas do Beco Diagonal. Espie a prévia e entre na lista VIP do Correio Coruja!",
  openGraph: {
    title: "Em Breve — O Profeta Diário",
    description:
      "Uma experiência mágica e interativa de fã para fã está chegando em oprofetadiario.com.br.",
    type: "website",
  },
};

export default function EmBreveRoute() {
  return <ComingSoonPage />;
}
