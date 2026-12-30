"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";
import { A4CvModal } from "../A4CvModal";
import { Button } from "../../ui/button";

export function GenerateCvNavButton({
  className = "",
}: {
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        size="sm"
        onClick={() => setOpen(true)}
        className={`rounded-full px-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white hover:opacity-95 shadow-[0_0_20px_-4px_rgba(56,189,248,0.5)] hover:scale-105 transition-all gap-1.5 font-semibold ${className}`}
      >
        <Sparkles className="size-3.5" />
        <span>Generate CV</span>
      </Button>
      <A4CvModal open={open} onOpenChange={setOpen} />
    </>
  );
}
