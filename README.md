# 📰 O Profeta Diário — Edição Digital de Produção

Aplicação **Full-Stack em produção** inspirada no icônico jornal mágico **O Profeta Diário** do universo de Harry Potter, construída com **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** e **Prisma ORM**.

---

## ✨ Recursos Principais

### 🪄 Experiência Editorial Mágica (Desktop, Tablet e Mobile)
- **Layout Broadsheet Autêntico**: Manchete principal, capitulares góticas (*drop caps*), colunas de leitura justificadas, molduras fotográficas vintage com revelação de cor ao passar o mouse e selo **Foto Encantada** para GIFs em movimento.
- **Modo Lumos / Nox**: Alternância fluida entre pergaminho envelhecido à luz do dia (**Lumos**) e edição noturna à luz de velas com tinta dourada (**Nox**).
- **Efeitos Mágicos Interativos**:
  - Partículas douradas flutuantes em Canvas de alta performance.
  - **Varinha Lumos** opcional que acompanha o cursor com brilho dourado e faíscas ao clicar.
  - **Pomo de Ouro** voador interativo (easter egg capturável no cabeçalho).
  - Faixa animada **Coruja Urgente** (Boletim do Ministério da Magia).
  - **Bilhete Dourado do Expresso de Hogwarts** com efeito de brilho metálico (*shimmer*) e bordas perfuradas.
  - **Cartaz "PROCURADA" de Azkaban** com runas giratórias e fotografia animada.
- **Leitor de Pergaminho Expandido**: Clique em qualquer matéria da capa para abrir o texto completo em um modal editorial imersivo com compartilhamento.

### 🦉 Modal de Assinantes — Correio Coruja
- Modal temático de envelope selado com cera vermelha para assinatura de notícias atualizadas.
- Seleção de **Casa de Hogwarts**, **Horário da Coruja** e **Frequência de envio**.
- Persistência real no banco de dados com geração automática de **Certificado Oficial Numerado** (`PD-2026-XXXX`).

### 🏛️ Back-end API + Painel Admin (`/admin`)
- Autenticação segura com senha criptografada (`scrypt`) e cookie `HttpOnly` assinado (`HMAC-SHA256`).
- **CRUD Completo de Matérias**: Crie, edite, publique/despublique, escolha a posição editorial na página (`HERO`, `FEATURED`, `PROMO_TICKET`, `GRID_SMALL`, `WIDE_FEATURE`, `SIDEBAR_MAIN`, `SIDEBAR_ITEM`, `SIDEBAR_WANTED`).
- **Upload de Imagens e GIFs Animados**: Envio direto para `/api/upload` (JPG, PNG, WEBP, AVIF e GIF até 10MB) + **Acervo de Mídia** integrado.
- **Gerenciador de Edições**: Atualize número da edição, data, clima mágico, preço em Nuques e texto do boletim urgente, ou crie novas edições e troque qual está no ar com 1 clique.
- **Gestão de Assinantes**: Listagem pesquisável + exportação em **CSV**.

---

## 🚀 Como Rodar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Configurar banco de dados e popular conteúdo inicial (seed)
npm run setup

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

Acesse:
- **Jornal ao vivo**: `http://localhost:3000`
- **Painel Admin (Redação)**: `http://localhost:3000/admin`

### Credenciais Iniciais do Admin (configuráveis em `.env`)
- **E-mail**: `admin@profetadiario.com`
- **Senha**: `Alohomora2026!`

---

## 🌐 Deploy em Produção (PostgreSQL)

Por padrão o projeto usa **SQLite** (`prisma/dev.db`) para funcionar imediatamente sem setup externo. Para usar **PostgreSQL** (Neon, Supabase, Railway, RDS) em produção:

1. Em `prisma/schema.prisma`, altere `provider = "sqlite"` para `provider = "postgresql"`.
2. Defina `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` nas variáveis de ambiente da sua hospedagem.
3. Execute `npx prisma db push && npm run db:seed` e `npm run build`.
