"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "../../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";

export const NAV_ITEMS = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Education", href: "/education", sectionId: "education" },
  { label: "CV", href: "/#cv", sectionId: "cv" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export function FloatingNav() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [activeKey, setActiveKey] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/project")) {
      setActiveKey("projects");
      return;
    }
    if (pathname.startsWith("/education")) {
      setActiveKey("education");
      return;
    }
    if (pathname.startsWith("/contact")) {
      setActiveKey("contact");
      return;
    }

    if (pathname !== "/") return;

    const sectionIds = NAV_ITEMS.map((i) => i.sectionId).filter(
      (id) => id !== "education"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveKey(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      {/* Desktop Inline Pill Links */}
      <nav
        aria-label="Primary navigation"
        className="hidden xl:flex items-center gap-0.5"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeKey === item.sectionId;
          return (
            <Link
              key={item.sectionId}
              href={item.href}
              onClick={() => setActiveKey(item.sectionId)}
              className={`group relative px-2.5 py-1.5 text-[18px] font-semibold whitespace-nowrap rounded-full transition-colors duration-200 ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={reduce ? undefined : "activeNavPill"}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/25 border border-cyan-400/40 shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)] -z-10"
                />
              )}
              <span className="group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:via-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 right-2.5 bottom-1 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-transform duration-300 group-hover:scale-x-100"
              />
            </Link>
          );
        })}
      </nav>

      {/* Tablet / Mobile Collapsible Menu */}
      <div className="xl:hidden">
        <Popover open={mobileOpen} onOpenChange={setMobileOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-9 rounded-full border border-border/60 bg-background/60"
              aria-label="Toggle navigation menu"
            >
              <svg
                className="pointer-events-none"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M4 12L20 12"
                  className="origin-center -translate-y-[6px] transition-all duration-300"
                />
                <path d="M4 12H20" className="transition-all duration-300" />
                <path
                  d="M4 12H20"
                  className="origin-center translate-y-[6px] transition-all duration-300"
                />
              </svg>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-60 p-2 bg-popover/95 backdrop-blur-xl border-border/60 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeKey === item.sectionId;
                return (
                  <Link
                    key={item.sectionId}
                    href={item.href}
                    onClick={() => {
                      setActiveKey(item.sectionId);
                      setMobileOpen(false);
                    }}
                    className={`px-3 py-2 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500/15 to-purple-500/15 text-foreground border border-cyan-500/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
}
