"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface MagicalEffectsProps {
  wandEnabled: boolean;
  isNox: boolean;
  onSnitchCatch?: () => void;
}

export function MagicalEffects({
  wandEnabled,
  isNox,
  onSnitchCatch,
}: MagicalEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pointer, setPointer] = useState({ x: -500, y: -500 });
  const [sparkles, setSparkles] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const [snitchCaught, setSnitchCaught] = useState(false);

  // Subtle floating golden motes / embers
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let animationId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 16 : 34;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.9 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.1),
      alpha: Math.random() * 0.55 + 0.15,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        m.x += m.vx + Math.sin(time * 0.0008 + m.phase) * 0.15;
        m.y += m.vy;

        if (m.y < -10) {
          m.y = canvas.height + 10;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -10) m.x = canvas.width + 10;
        if (m.x > canvas.width + 10) m.x = -10;

        const pulse = (Math.sin(time * 0.002 + m.phase) + 1) * 0.5;
        const opacity = m.alpha * (0.45 + pulse * 0.55);

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = isNox
          ? `rgba(242, 203, 114, ${opacity})`
          : `rgba(176, 121, 32, ${opacity * 0.7})`;
        ctx.shadowBlur = isNox ? 10 : 5;
        ctx.shadowColor = isNox
          ? "rgba(242, 203, 114, 0.8)"
          : "rgba(176, 121, 32, 0.5)";
        ctx.fill();
      }
      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [isNox]);

  // Wand spotlight + click sparkles
  useEffect(() => {
    if (!wandEnabled) return;
    const handleMove = (e: PointerEvent) => {
      setPointer({ x: e.clientX, y: e.clientY });
    };
    const handleClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setSparkles((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 700);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("click", handleClick);
    };
  }, [wandEnabled]);

  const handleCatchSnitch = () => {
    setSnitchCaught(true);
    onSnitchCatch?.();
    setTimeout(() => setSnitchCaught(false), 18000);
  };

  return (
    <>
      {/* Ambient floating gold dust */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      />

      {/* Lumos Wand Spotlight */}
      {wandEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
          style={{
            background: isNox
              ? `radial-gradient(280px circle at ${pointer.x}px ${pointer.y}px, rgba(246, 206, 108, 0.22), rgba(217, 152, 54, 0.06) 45%, transparent 72%)`
              : `radial-gradient(240px circle at ${pointer.x}px ${pointer.y}px, rgba(212, 161, 60, 0.16), transparent 68%)`,
          }}
        />
      )}

      {/* Wand Click Sparkle Bursts */}
      <AnimatePresence>
        {wandEnabled &&
          sparkles.map((sp) => (
            <motion.div
              key={sp.id}
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 1.9, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2"
              style={{ left: sp.x, top: sp.y }}
            >
              <div className="relative h-10 w-10">
                <Sparkles className="h-10 w-10 text-amber-400 drop-shadow-[0_0_12px_rgba(245,190,65,0.9)]" />
              </div>
            </motion.div>
          ))}
      </AnimatePresence>

      {/* Interactive Golden Snitch Easter Egg (Desktop & Tablet) */}
      <AnimatePresence>
        {!snitchCaught && (
          <motion.button
            type="button"
            onClick={handleCatchSnitch}
            title="Capture o Pomo de Ouro! (+150 pontos)"
            aria-label="Capturar Pomo de Ouro"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, 32, -18, 42, -10, 0],
              y: [0, -18, 12, -8, 18, 0],
            }}
            exit={{ scale: 2.2, opacity: 0 }}
            transition={{
              x: { duration: 13, repeat: Infinity, ease: "easeInOut" },
              y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            }}
            className="fixed right-10 top-28 z-40 hidden cursor-pointer items-center justify-center rounded-full p-2 focus:outline-none md:flex"
          >
            <span className="relative flex items-center justify-center">
              {/* Left wing */}
              <motion.span
                animate={{ rotate: [-24, 24, -24] }}
                transition={{ duration: 0.22, repeat: Infinity }}
                className="h-2.5 w-6 -mr-1 origin-right rounded-l-full bg-gradient-to-l from-amber-100/95 via-amber-200/80 to-transparent shadow-[0_0_8px_rgba(255,220,130,0.8)]"
              />
              {/* Golden orb */}
              <span className="relative h-4 w-4 rounded-full bg-gradient-to-br from-yellow-200 via-amber-400 to-amber-700 shadow-[0_0_16px_rgba(245,188,52,0.95)] ring-1 ring-amber-200/80" />
              {/* Right wing */}
              <motion.span
                animate={{ rotate: [24, -24, 24] }}
                transition={{ duration: 0.22, repeat: Infinity }}
                className="h-2.5 w-6 -ml-1 origin-left rounded-r-full bg-gradient-to-r from-amber-100/95 via-amber-200/80 to-transparent shadow-[0_0_8px_rgba(255,220,130,0.8)]"
              />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
