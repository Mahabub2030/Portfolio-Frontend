import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { getMe } from "../../../services/userServices";
import { Button } from "../../ui/button";
import { ThemeToggle } from "../ThemeToggle";
import { BrandLogo } from "./BrandLogo";
import { FloatingNav } from "./FloatingNav";
import { GenerateCvNavButton } from "./GenerateCvNavButton";
import UserMenu from "./user-menu";

export default async function Navbar() {
  const response = await getMe();
  const user = response?.data || null;

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-[1440px] mx-auto pointer-events-auto">
        {/* Rotating Gradient Border Wrapper */}
        <div className="relative rounded-full p-[1.5px] overflow-hidden shadow-[0_8px_36px_-10px_rgba(56,189,248,0.3)]">
          <div
            aria-hidden="true"
            className="absolute -inset-[120%] bg-[conic-gradient(from_0deg,rgba(34,211,238,0.75),rgba(59,130,246,0.75),rgba(168,85,247,0.8),rgba(34,211,238,0.75))] animate-spin-slow"
          />

          {/* Inner Glassmorphism Pill */}
          <div className="relative flex h-16 md:h-[76px] items-center justify-between gap-3 rounded-full backdrop-blur-xl bg-background/85 dark:bg-slate-950/85 text-foreground px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            {/* Left: Animated Brand Logo */}
            <BrandLogo />

            {/* Center: Navigation Links */}
            <div className="hidden xl:flex justify-center flex-1 min-w-0">
              <FloatingNav />
            </div>

            {/* Right: GitHub, ThemeToggle, Generate CV, Auth, Mobile Menu */}
            <div className="flex items-center justify-end gap-2 shrink-0">
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="hidden sm:inline-flex size-9 rounded-full border border-border/60 bg-background/60 hover:border-cyan-500/50 hover:scale-105 transition-all"
              >
                <a
                  href="https://github.com/Mahabub2030"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                >
                  <FaGithub className="size-4" />
                </a>
              </Button>

              <ThemeToggle />

              <GenerateCvNavButton className="hidden md:inline-flex" />

              {user?.email ? (
                <UserMenu user={user} />
              ) : (
                <Link href="/login" className="hidden 2xl:inline-block">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-border/70 bg-background/60 hover:bg-accent/70 rounded-full px-4"
                  >
                    Login
                  </Button>
                </Link>
              )}

              <div className="xl:hidden">
                <FloatingNav />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
