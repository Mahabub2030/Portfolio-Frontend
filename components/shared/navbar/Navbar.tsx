import { LogIn } from "lucide-react";
import Link from "next/link";
import { getMe } from "../../../services/userServices";
import { Button } from "../../ui/button";
import { ThemeToggle } from "../ThemeToggle";
import { BrandLogo } from "./BrandLogo";
import { FloatingNav } from "./FloatingNav";
import UserMenu from "./user-menu";

export default async function Navbar() {
  const response = await getMe();
  const user = response?.data || null;

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-[1440px] mx-auto pointer-events-auto">
        {/* Rotating Gradient Border Wrapper */}
        <div className="relative rounded-full p-[1.5px] overflow-hidden shadow-[0_8px_36px_-10px_rgba(56,189,248,0.3)]">
          {/* <div
            aria-hidden="true"
            className="absolute -inset-[120%] bg-[conic-gradient(from_0deg,rgba(34,211,238,0.75),rgba(59,130,246,0.75),rgba(168,85,247,0.8),rgba(34,211,238,0.75))] animate-spin-slow"
          /> */}

          {/* Inner Glassmorphism Pill */}
          <div className="relative flex h-16 md:h-[76px] items-center justify-between gap-3 rounded-full backdrop-blur-xl bg-background/85 dark:bg-slate-950/85 text-foreground px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            {/* Left: Animated Brand Logo + Typing Name */}
            <div className="flex items-center gap-3 min-w-0">
              <BrandLogo />
            </div>

            {/* Center: Navigation Links */}
            <div className="hidden xl:flex justify-center flex-1 min-w-0">
              <FloatingNav />
            </div>

            {/* Right: ThemeToggle, Auth, Mobile Menu */}
            <div className="flex items-center justify-end gap-2 shrink-0">
              <ThemeToggle />

              {user?.email ? (
                <UserMenu user={user} />
              ) : (
                <Button
                  asChild
                  size="sm"
                  className="h-10 rounded-full px-3 sm:px-5 gap-2 font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-md shadow-cyan-500/20 hover:opacity-90 transition-opacity"
                >
                  <Link href="/login" aria-label="Login">
                    <LogIn className="size-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Login</span>
                  </Link>
                </Button>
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
