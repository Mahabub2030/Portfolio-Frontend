"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface AmbientBackgroundProps {
  variant?: "default" | "subtle";
}

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const NODE_COLORS = [
  "rgba(34, 211, 238, 0.55)", // cyan
  "rgba(96, 165, 250, 0.55)", // blue
  "rgba(168, 85, 247, 0.55)", // purple
];

export function AmbientBackground({
  variant = "default",
}: AmbientBackgroundProps) {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

  // Desktop mouse-following glow
  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMove = (e: PointerEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [shouldReduceMotion]);

  // Lightweight neural network particle canvas with connecting lines
  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = width < 768 ? 22 : width < 1200 ? 34 : 46;
    const maxDistance = width < 768 ? 110 : 145;

    const particles: NodeParticle[] = Array.from(
      { length: particleCount },
      (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: (idx % 2) + 1.5,
        color: NODE_COLORS[idx % NODE_COLORS.length],
      })
    );

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.18;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [shouldReduceMotion]);

  const opacityClass =
    variant === "subtle"
      ? "opacity-45 dark:opacity-55"
      : "opacity-80 dark:opacity-95";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-500 ${opacityClass}`}
    >
      {/* Top-center cosmic aurora / AI gradient */}
      <div className="absolute -top-44 left-1/2 -translate-x-1/2 h-[28rem] w-[64rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.28)_0%,rgba(56,189,248,0.16)_42%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.38)_0%,rgba(34,211,238,0.22)_42%,transparent_72%)] blur-3xl animate-pulse-slow" />

      {/* Subtle animated digital grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,119,198,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,119,198,0.06)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Neural Network Particle Canvas */}
      {!shouldReduceMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-70 dark:opacity-80"
        />
      )}

      {/* Floating Geometric Shapes */}
      <motion.div
        className="hidden md:block absolute top-28 right-[12%] size-16 rounded-2xl border border-cyan-500/20 rotate-12"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -14, 0], rotate: [12, 24, 12] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="hidden md:block absolute bottom-32 left-[8%] size-12 rounded-full border border-purple-500/25"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 12, 0], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Cursor-following soft radial glow on desktop */}
      {cursor && !shouldReduceMotion && (
        <div
          className="fixed inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(440px circle at ${cursor.x}px ${cursor.y}px, rgba(56, 189, 248, 0.09), rgba(139, 92, 246, 0.04) 40%, transparent 70%)`,
          }}
        />
      )}

      {/* Floating Glowing Gradient Orbs */}
      <motion.div
        className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-transparent blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 30, -10, 0],
                y: [0, 20, -15, 0],
                scale: [1, 1.06, 0.97, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/4 -right-32 h-[30rem] w-[30rem] rounded-full bg-gradient-to-bl from-purple-500/20 via-violet-500/15 to-transparent blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -25, 15, 0],
                y: [0, -20, 25, 0],
                scale: [1, 0.95, 1.05, 1],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -bottom-40 left-1/3 h-[24rem] w-[24rem] rounded-full bg-gradient-to-tr from-blue-600/15 via-cyan-400/15 to-transparent blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 20, -20, 0],
                y: [0, -15, 10, 0],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
