"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

export function BrandLogo() {
  const reduce = useReducedMotion();

  return (
    <Link
      href="/"
      aria-label="Mahabub Alam — Home"
      className="group inline-flex items-center gap-2.5 sm:gap-3 shrink-0 focus:outline-none"
    >
      {/* Animated MA Monogram */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={reduce ? undefined : { scale: 1.07 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative flex size-9 sm:size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 p-[1.5px] shadow-[0_0_20px_-4px_rgba(56,189,248,0.55)] group-hover:shadow-[0_0_26px_-2px_rgba(168,85,247,0.65)] transition-shadow"
      >
        <div className="flex size-full items-center justify-center rounded-[10px] bg-background/90 dark:bg-slate-950/90 backdrop-blur-md">
          <span className="text-xs sm:text-sm font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            MA
          </span>
        </div>
      </motion.div>

      {/* Name & Desktop Subtitle */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
        className="flex flex-col leading-tight"
      >
        <span className="text-xl sm:text-2xl lg:text-[27px] font-extrabold tracking-tight bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 dark:from-cyan-300 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent animate-gradient-x drop-shadow-[0_0_12px_rgba(56,189,248,0.25)] group-hover:scale-[1.03] transition-transform origin-left whitespace-nowrap">
          Mahabub Alam
        </span>
        <span className="hidden lg:block text-[10px] font-medium tracking-wider uppercase text-muted-foreground">
          Full Stack Developer
        </span>
      </motion.div>
    </Link>
  );
}
