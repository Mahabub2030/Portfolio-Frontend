"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

export function ScrollUtilities() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduce ? scrollYProgress : scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
      />

      {/* Back to Top Button (bottom-left so it never overlaps Ask AI on bottom-right) */}
      {showTop && (
        <Button
          onClick={scrollToTop}
          size="icon"
          variant="outline"
          aria-label="Back to top"
          className="fixed bottom-5 left-5 z-40 size-10 rounded-full border-border/70 bg-card/80 backdrop-blur-xl shadow-lg hover:border-cyan-500/50 transition-all"
        >
          <ArrowUp className="size-4" />
        </Button>
      )}
    </>
  );
}
