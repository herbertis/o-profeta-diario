"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { withBasePath } from "@/lib/assets";

interface AnimatedPhotoFrameProps {
  src: string;
  alt: string;
  caption?: string | null;
  isAnimated?: boolean;
  aspectClass?: string;
  priority?: boolean;
}

export function AnimatedPhotoFrame({
  src,
  alt,
  caption,
  isAnimated = false,
  aspectClass = "aspect-[16/10]",
}: AnimatedPhotoFrameProps) {
  return (
    <figure className="group relative overflow-hidden">
      <div
        className={`relative w-full overflow-hidden border-2 border-[var(--rule)] bg-black/90 p-1 shadow-md ${aspectClass}`}
      >
        {/* Inner antique plate border */}
        <div className="relative h-full w-full overflow-hidden border border-[var(--gold)]/60">
          <img
            src={withBasePath(src)}
            alt={alt}
            loading="lazy"
            className={`newspaper-photo h-full w-full object-cover ${
              isAnimated ? "photo-enchanted-motion" : "group-hover:scale-[1.03]"
            }`}
          />

          {/* Subtle vignette inside photo plate */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_52%,rgba(12,8,4,0.45)_100%)]" />

          {/* Ornate brass corner brackets */}
          <span className="pointer-events-none absolute left-1.5 top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-amber-300/75" />
          <span className="pointer-events-none absolute right-1.5 top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-amber-300/75" />
          <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-amber-300/75" />
          <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-amber-300/75" />

          {/* Moving photo seal */}
          {isAnimated && (
            <div className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-1 rounded-sm border border-amber-300/60 bg-black/75 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-200 backdrop-blur-xs font-meta">
              <Sparkles className="h-2.5 w-2.5 text-amber-300" />
              Foto Encantada
            </div>
          )}
        </div>
      </div>

      {caption && (
        <figcaption className="mt-2 border-l-2 border-[var(--gold)] pl-2.5 text-sm italic leading-snug text-[var(--ink-muted)] font-body">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
