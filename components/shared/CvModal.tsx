"use client";

import { Download, ExternalLink, FileText, Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

interface CvModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  localCvPath?: string;
  fallbackUrl: string;
}

export function CvModal({
  open,
  onOpenChange,
  localCvPath = "/cv/Mahabub-Alam-CV.pdf",
  fallbackUrl,
}: CvModalProps) {
  const [checking, setChecking] = useState(false);
  const [hasLocalPdf, setHasLocalPdf] = useState<boolean | null>(null);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setChecking(true);

    fetch(localCvPath, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setHasLocalPdf(res.ok);
      })
      .catch(() => {
        if (!cancelled) setHasLocalPdf(false);
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, localCvPath]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CV / Resume Preview"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-border/70 bg-card/95 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-border/60 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10">
          <div className="flex items-center gap-2.5">
            <FileText className="size-5 text-cyan-400" />
            <div>
              <h2 className="text-base sm:text-lg font-semibold leading-none">
                Mahabub Alam — CV / Resume
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Full Stack Developer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasLocalPdf ? (
              <Button asChild size="sm" className="gap-1.5">
                <a href={localCvPath} download="Mahabub-Alam-CV.pdf">
                  <Download className="size-4" />
                  <span>Download CV</span>
                </a>
              </Button>
            ) : (
              <Button asChild size="sm" className="gap-1.5">
                <a
                  href={fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4" />
                  <span>Open Resume</span>
                </a>
              </Button>
            )}

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              aria-label="Close CV preview"
              className="size-8 rounded-full"
            >
              <X className="size-4" />
            </Button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-[60vh] bg-background/60 flex items-center justify-center p-4">
          {checking ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-cyan-400" />
              <span>Loading CV preview...</span>
            </div>
          ) : hasLocalPdf ? (
            <iframe
              src={localCvPath}
              title="Mahabub Alam CV Preview"
              className="w-full h-[70vh] rounded-xl border border-border/60 bg-white"
            />
          ) : (
            <div className="max-w-md text-center space-y-4 p-6 rounded-2xl border border-dashed border-border/70 bg-card/60">
              <FileText className="size-10 text-cyan-400 mx-auto" />
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold">
                  Local CV PDF Not Added Yet
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Place your PDF file at{" "}
                  <code className="px-1.5 py-0.5 rounded bg-muted text-foreground">
                    public/cv/Mahabub-Alam-CV.pdf
                  </code>{" "}
                  for inline preview, or open your hosted resume below.
                </p>
              </div>
              <Button asChild className="gap-2">
                <a
                  href={fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4" />
                  <span>View Hosted Resume</span>
                </a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
