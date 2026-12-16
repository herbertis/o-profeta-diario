import fs from "fs/promises";
import path from "path";
import { execSync } from "child_process";
import { PrismaClient } from "@prisma/client";

const ROOT = process.cwd();
const STAGE = path.join(ROOT, ".pages-build");
const BASE_PATH = "/o-profeta-diario";

async function copyDir(src: string, dest: string) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function main() {
  console.log("🦉 Exportando edição atual do banco de dados...");
  const prisma = new PrismaClient();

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

  await prisma.$disconnect();

  if (!edition) {
    throw new Error("Nenhuma edição publicada encontrada no banco de dados.");
  }

  const serializedEdition = {
    ...edition,
    createdAt: edition.createdAt.toISOString(),
    updatedAt: edition.updatedAt.toISOString(),
    articles: edition.articles.map((a) => ({
      ...a,
      createdAt: a.createdAt.toISOString(),
      updatedAt: a.updatedAt.toISOString(),
    })),
  };

  const staticPayload = {
    edition: serializedEdition,
    editions: [
      {
        id: edition.id,
        number: edition.number,
        title: edition.title,
        dateLabel: edition.dateLabel,
      },
    ],
    subscriberCount: Math.max(subscriberCount, 128),
  };

  console.log("📦 Preparando ambiente isolado de build estático (.pages-build)...");
  await fs.rm(STAGE, { recursive: true, force: true });
  await fs.mkdir(STAGE, { recursive: true });

  // Symlink node_modules for instant build without reinstalling
  await fs.symlink(
    path.join(ROOT, "node_modules"),
    path.join(STAGE, "node_modules"),
    "dir"
  );

  // Copy core config files
  for (const file of ["package.json", "tsconfig.json", "postcss.config.mjs"]) {
    await fs.copyFile(path.join(ROOT, file), path.join(STAGE, file));
  }

  // Copy ONLY public newspaper assets (media + any uploads used)
  await copyDir(
    path.join(ROOT, "public", "media"),
    path.join(STAGE, "public", "media")
  );
  try {
    const uploads = await fs.readdir(path.join(ROOT, "public", "uploads"));
    const realUploads = uploads.filter((f) => f !== ".gitkeep");
    if (realUploads.length > 0) {
      await copyDir(
        path.join(ROOT, "public", "uploads"),
        path.join(STAGE, "public", "uploads")
      );
    }
  } catch {
    // no uploads
  }

  // Copy ONLY public newspaper frontend code (ZERO admin, api, auth, prisma, middleware!)
  await fs.mkdir(path.join(STAGE, "src", "app", "privacidade"), {
    recursive: true,
  });
  await fs.mkdir(path.join(STAGE, "src", "lib"), { recursive: true });
  await fs.mkdir(path.join(STAGE, "src", "types"), { recursive: true });
  await fs.mkdir(path.join(STAGE, "src", "data"), { recursive: true });

  await fs.copyFile(
    path.join(ROOT, "src", "app", "layout.tsx"),
    path.join(STAGE, "src", "app", "layout.tsx")
  );
  await fs.copyFile(
    path.join(ROOT, "src", "app", "globals.css"),
    path.join(STAGE, "src", "app", "globals.css")
  );
  await fs.copyFile(
    path.join(ROOT, "src", "app", "privacidade", "page.tsx"),
    path.join(STAGE, "src", "app", "privacidade", "page.tsx")
  );
  await copyDir(
    path.join(ROOT, "src", "components", "newspaper"),
    path.join(STAGE, "src", "components", "newspaper")
  );
  await fs.copyFile(
    path.join(ROOT, "src", "lib", "assets.ts"),
    path.join(STAGE, "src", "lib", "assets.ts")
  );
  await fs.copyFile(
    path.join(ROOT, "src", "lib", "houses.ts"),
    path.join(STAGE, "src", "lib", "houses.ts")
  );
  await fs.copyFile(
    path.join(ROOT, "src", "types", "newspaper.ts"),
    path.join(STAGE, "src", "types", "newspaper.ts")
  );

  // Write static edition snapshot
  await fs.writeFile(
    path.join(STAGE, "src", "data", "static-edition.json"),
    JSON.stringify(staticPayload, null, 2),
    "utf8"
  );

  // Write static HomePage (no Prisma at runtime)
  const staticHomeTsx = `import React from "react";
import staticData from "@/data/static-edition.json";
import type { EditionDTO } from "@/types/newspaper";
import { NewspaperClient } from "@/components/newspaper/NewspaperClient";

export default function HomePage() {
  return (
    <NewspaperClient
      initialEdition={staticData.edition as unknown as EditionDTO}
      editions={staticData.editions}
      initialSubscriberCount={staticData.subscriberCount}
    />
  );
}
`;
  await fs.writeFile(
    path.join(STAGE, "src", "app", "page.tsx"),
    staticHomeTsx,
    "utf8"
  );

  // Write Next.js static export config tailored for GitHub Pages subpath
  const nextExportConfig = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "${BASE_PATH}",
  assetPrefix: "${BASE_PATH}",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
`;
  await fs.writeFile(
    path.join(STAGE, "next.config.ts"),
    nextExportConfig,
    "utf8"
  );

  console.log("✨ Compilando build estático otimizado para GitHub Pages...");
  execSync("npx next build", {
    cwd: STAGE,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: BASE_PATH,
      NEXT_PUBLIC_STATIC_EXPORT: "true",
    },
  });

  // Add .nojekyll and public README.md into out/
  const outDir = path.join(STAGE, "out");
  await fs.writeFile(path.join(outDir, ".nojekyll"), "", "utf8");
  await fs.copyFile(
    path.join(ROOT, "README.md"),
    path.join(outDir, "README.md")
  );

  console.log(`✅ Build estático pronto em: ${outDir}`);
}

main().catch((err) => {
  console.error("❌ Erro ao gerar build estático:", err);
  process.exit(1);
});
