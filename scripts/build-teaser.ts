import fs from "fs/promises";
import path from "path";
import { execSync } from "child_process";

const ROOT = process.cwd();
const STAGE = path.join(ROOT, ".teaser-build");
const OUTPUT_DIR = path.join(ROOT, "teaser-dist");
const CUSTOM_DOMAIN = "oprofetadiario.com.br";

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
  console.log("✨ Preparando build estático da página 'Em Breve' para oprofetadiario.com.br...");
  await fs.rm(STAGE, { recursive: true, force: true });
  await fs.rm(OUTPUT_DIR, { recursive: true, force: true });
  await fs.mkdir(STAGE, { recursive: true });

  // Symlink node_modules for fast build
  await fs.symlink(
    path.join(ROOT, "node_modules"),
    path.join(STAGE, "node_modules"),
    "dir"
  );

  // Copy core config files
  for (const file of ["package.json", "tsconfig.json", "postcss.config.mjs"]) {
    await fs.copyFile(path.join(ROOT, file), path.join(STAGE, file));
  }

  // Copy only the teaser media files needed
  await fs.mkdir(path.join(STAGE, "public", "media"), { recursive: true });
  const teaserMedia = [
    "icon-harry-potter.webp",
    "harry-potter.gif",
    "tumblr_7876be44242e92b834f8b243df7659fa_d903c243_540.gif",
    "hogsmeade-david-lee-thompson.jpg",
  ];
  for (const file of teaserMedia) {
    await fs.copyFile(
      path.join(ROOT, "public", "media", file),
      path.join(STAGE, "public", "media", file)
    );
  }

  // Copy only the minimal files needed for the standalone teaser site
  await fs.mkdir(path.join(STAGE, "src", "app", "privacidade"), {
    recursive: true,
  });
  await fs.mkdir(path.join(STAGE, "src", "components", "newspaper"), {
    recursive: true,
  });
  await fs.mkdir(path.join(STAGE, "src", "components", "teaser"), {
    recursive: true,
  });
  await fs.mkdir(path.join(STAGE, "src", "lib"), { recursive: true });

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
  await fs.copyFile(
    path.join(ROOT, "src", "components", "newspaper", "MagicalEffects.tsx"),
    path.join(STAGE, "src", "components", "newspaper", "MagicalEffects.tsx")
  );
  await fs.copyFile(
    path.join(ROOT, "src", "components", "teaser", "ComingSoonPage.tsx"),
    path.join(STAGE, "src", "components", "teaser", "ComingSoonPage.tsx")
  );
  await fs.copyFile(
    path.join(ROOT, "src", "lib", "assets.ts"),
    path.join(STAGE, "src", "lib", "assets.ts")
  );
  await fs.copyFile(
    path.join(ROOT, "src", "lib", "houses.ts"),
    path.join(STAGE, "src", "lib", "houses.ts")
  );

  // Make ComingSoonPage the root "/" page of the standalone teaser build
  await fs.copyFile(
    path.join(ROOT, "src", "app", "em-breve", "page.tsx"),
    path.join(STAGE, "src", "app", "page.tsx")
  );

  const nextExportConfig = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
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

  execSync("npx next build", {
    cwd: STAGE,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: "",
      NEXT_PUBLIC_STATIC_EXPORT: "true",
    },
  });

  // Move final export to teaser-dist/ with CNAME & .nojekyll ready for custom domain deploy
  await copyDir(path.join(STAGE, "out"), OUTPUT_DIR);
  await fs.writeFile(path.join(OUTPUT_DIR, ".nojekyll"), "", "utf8");
  await fs.writeFile(path.join(OUTPUT_DIR, "CNAME"), `${CUSTOM_DOMAIN}\n`, "utf8");

  await fs.rm(STAGE, { recursive: true, force: true });
  console.log(`✅ Página 'Em Breve' pronta para deploy em: ${OUTPUT_DIR}`);
}

main().catch((err) => {
  console.error("❌ Erro ao gerar página Em Breve:", err);
  process.exit(1);
});
