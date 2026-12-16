import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Cookie, Feather, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade e Cookies — O Profeta Diário",
  description:
    "Saiba como O Profeta Diário trata dados de assinantes, cookies de navegação e o caráter criativo feito de fã para fã.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="parchment-shell paper-grain min-h-screen px-3 py-8 sm:px-6 sm:py-12">
      <div className="broadsheet-page mx-auto max-w-4xl border-2 border-[var(--rule)] px-5 py-7 text-[var(--ink)] sm:px-10 sm:py-10">
        {/* Top bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--rule)] pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[var(--rule-soft)] px-3 py-1.5 font-meta text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper-card)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar ao Jornal
          </Link>

          <span className="font-meta text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
            Atualizada em Dezembro de 2026
          </span>
        </div>

        {/* Title */}
        <header className="mb-8 text-center">
          <p className="font-meta text-[11px] font-bold uppercase tracking-[0.26em] text-[var(--gold)]">
            ✦ Transparência & Proteção de Dados (LGPD) ✦
          </p>
          <h1 className="mt-2 font-masthead text-3xl font-black sm:text-5xl">
            Política de Privacidade e Cookies
          </h1>
          <p className="mx-auto mt-2 max-w-2xl font-body text-base italic text-[var(--ink-muted)] sm:text-lg">
            Como protegemos as informações enviadas pelo Correio Coruja e como
            utilizamos cookies na experiência digital de O Profeta Diário.
          </p>
        </header>

        {/* Fan Project Notice */}
        <section className="mb-8 border-2 border-dashed border-[var(--gold)] bg-[var(--paper-surface)]/80 p-5">
          <h2 className="flex items-center gap-2 font-meta text-xs font-bold uppercase tracking-[0.2em] text-[var(--crimson)]">
            <Sparkles className="h-4 w-4 text-[var(--gold)]" />
            1. Projeto Independente Criado por Fãs
          </h2>
          <p className="mt-2 text-left text-pretty font-body text-base leading-relaxed text-[var(--ink-soft)]">
            <strong>O Profeta Diário</strong> é um projeto digital criativo e
            independente feito <strong>de fã para fã</strong>, com histórias
            originais que imaginam o universo bruxo após os acontecimentos
            clássicos. Este site <strong>não segue publicações oficiais</strong>{" "}
            e não possui qualquer vínculo comercial, editorial ou institucional
            com Warner Bros., J.K. Rowling ou marcas registradas do universo
            Wizarding World. Seu único propósito é entretenimento, imersão e
            diversão para leitores.
          </p>
        </section>

        {/* Sections */}
        <div className="space-y-7 text-left text-pretty font-body text-[1.08rem] leading-[1.68] text-[var(--ink)]">
          <section>
            <h2 className="flex items-center gap-2 border-b border-[var(--rule-soft)] pb-1.5 font-headline text-2xl font-bold">
              <Feather className="h-5 w-5 text-[var(--gold)]" />
              2. Dados Coletados no Modal de Assinantes (Correio Coruja)
            </h2>
            <p className="mt-3">
              Quando você opta voluntariamente por assinar nossas atualizações
              pelo modal <strong>Correio Coruja</strong>, coletamos apenas os
              dados fornecidos diretamente por você:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6 text-[var(--ink-soft)]">
              <li>
                <strong>Nome (ou apelido bruxo)</strong> e{" "}
                <strong>endereço de e-mail</strong>, utilizados exclusivamente
                para identificar sua assinatura e enviar notificações de novas
                edições do jornal.
              </li>
              <li>
                <strong>Preferências temáticas</strong> (Casa de Hogwarts,
                horário e frequência de envio), usadas apenas para personalizar
                sua experiência e gerar seu Certificado de Assinatura.
              </li>
            </ul>
            <p className="mt-3">
              <strong>Nunca vendemos, alugamos ou compartilhamos</strong> seu
              e-mail com terceiros para fins publicitários.
            </p>
          </section>

          <section>
            <h2 className="flex items-center gap-2 border-b border-[var(--rule-soft)] pb-1.5 font-headline text-2xl font-bold">
              <Cookie className="h-5 w-5 text-[var(--gold)]" />
              3. Política de Cookies e Armazenamento Local
            </h2>
            <p className="mt-3">
              Utilizamos cookies e armazenamento local (`localStorage`) de forma
              mínima e transparente para garantir o funcionamento e a imersão do
              jornal:
            </p>

            <div className="mt-4 overflow-x-auto border border-[var(--rule-soft)]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--rule-soft)] bg-[var(--paper-surface)] font-meta text-[11px] uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-2.5">Cookie / Chave</th>
                    <th className="px-4 py-2.5">Tipo</th>
                    <th className="px-4 py-2.5">Finalidade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--rule-soft)]">
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs">
                      profeta_cookie_consent
                    </td>
                    <td className="px-4 py-2.5 font-semibold">Essencial</td>
                    <td className="px-4 py-2.5">
                      Armazena sua escolha no banner de consentimento de
                      cookies.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs">
                      profeta_welcome_seen_v1
                    </td>
                    <td className="px-4 py-2.5 font-semibold">Essencial</td>
                    <td className="px-4 py-2.5">
                      Evita que a Carta de Boas-Vindas reabra automaticamente a
                      cada recarregamento.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs">
                      profeta_selected_house
                    </td>
                    <td className="px-4 py-2.5 font-semibold">Preferência</td>
                    <td className="px-4 py-2.5">
                      Lembra a Casa de Hogwarts selecionada para manter as cores
                      e o boletim da sua Casa.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs">
                      profeta_ui_prefs
                    </td>
                    <td className="px-4 py-2.5 font-semibold">Preferência</td>
                    <td className="px-4 py-2.5">
                      Lembra sua escolha de modo Lumos/Nox e efeito da Varinha
                      Lumos (somente se você aceitar cookies de preferência).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 border-b border-[var(--rule-soft)] pb-1.5 font-headline text-2xl font-bold">
              <ShieldCheck className="h-5 w-5 text-[var(--gold)]" />
              4. Seus Direitos (LGPD — Lei nº 13.709/2018)
            </h2>
            <p className="mt-3">
              A qualquer momento, você pode exercer seus direitos como titular
              dos dados:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6 text-[var(--ink-soft)]">
              <li>
                Solicitar confirmação, acesso ou correção dos dados da sua
                assinatura do Correio Coruja.
              </li>
              <li>
                Revogar o consentimento de cookies pelo link{" "}
                <strong>“Cookies”</strong> no rodapé do jornal ou limpando os
                cookies no seu navegador.
              </li>
              <li>
                Solicitar a exclusão definitiva do seu cadastro de assinante.
              </li>
            </ul>
          </section>
        </div>

        {/* Footer Action */}
        <div className="double-rule-top mt-10 flex flex-col items-center justify-between gap-4 pt-6 sm:flex-row">
          <p className="font-meta text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            O Profeta Diário • Projeto Independente de Fãs
          </p>
          <Link
            href="/"
            className="wax-seal inline-flex items-center gap-2 border border-amber-300/60 px-5 py-2.5 font-meta text-xs font-bold uppercase tracking-[0.18em] text-amber-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar à Capa do Jornal
          </Link>
        </div>
      </div>
    </div>
  );
}
