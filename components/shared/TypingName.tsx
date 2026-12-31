"use client";

import { useEffect, useState } from "react";

type Props = {
  text?: string;
  typeSpeed?: number; // ms per character when typing
  deleteSpeed?: number; // ms per character when erasing
  pauseMs?: number; // pause after fully typed / fully erased
  className?: string;
};

export function TypingName({
  text = "mahabub Alam",
  typeSpeed = 120,
  deleteSpeed = 70,
  pauseMs = 1400,
  className = "",
}: Props) {
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(text);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && display === text) {
      timeout = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && display === "") {
      timeout = setTimeout(() => setDeleting(false), 400);
    } else {
      timeout = setTimeout(
        () => setDisplay(text.slice(0, display.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed,
      );
    }

    return () => clearTimeout(timeout);
  }, [display, deleting, text, typeSpeed, deleteSpeed, pauseMs, reduceMotion]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{display}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block w-[2px] h-[1em] align-[-0.1em] bg-current animate-pulse"
      />
    </span>
  );
}
