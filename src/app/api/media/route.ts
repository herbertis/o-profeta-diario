import { NextResponse } from "next/server";
import { readdir } from "fs/promises";
import path from "path";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const IMAGE_EXT = /\.(png|jpe?g|webp|gif|avif)$/i;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const items: { url: string; name: string; source: "media" | "uploads"; isAnimated: boolean }[] = [];

    for (const folder of ["uploads", "media"] as const) {
      const dir = path.join(process.cwd(), "public", folder);
      try {
        const files = await readdir(dir);
        for (const f of files) {
          if (IMAGE_EXT.test(f)) {
            items.push({
              url: `/${folder}/${f}`,
              name: f,
              source: folder,
              isAnimated: f.toLowerCase().endsWith(".gif"),
            });
          }
        }
      } catch {
        // folder may not exist yet
      }
    }

    return NextResponse.json({ items });
  } catch (error) {
    console.error("GET /api/media error:", error);
    return NextResponse.json(
      { error: "Erro ao listar galeria de mídia." },
      { status: 500 }
    );
  }
}
