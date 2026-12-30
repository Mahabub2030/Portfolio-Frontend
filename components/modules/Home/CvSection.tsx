"use client";

import { Download, Eye, FileText, Loader2, Printer, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { downloadA4CvPdf } from "../../../lib/cv/generateCvPdf";
import { A4CvModal } from "../../shared/A4CvModal";
import { SlideUp } from "../../shared/MotionPrimitives";
import { BorderBeam } from "../../ui/border-beam";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";

export function CvSection() {
  const [cvOpen, setCvOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      await downloadA4CvPdf();
      toast.success("Downloaded Mahabub-Alam-CV.pdf (A4)");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate PDF.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="cv"
      className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto"
    >
      <SlideUp>
        <Card className="relative overflow-hidden rounded-3xl bg-card/70 backdrop-blur-xl border-border/60 shadow-lg">
          <BorderBeam
            size={180}
            duration={10}
            className="from-transparent via-cyan-400 to-purple-500"
          />
          <CardContent className="p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-background/60 px-4 py-1.5 text-sm font-medium text-cyan-400">
                <Sparkles className="size-4" />
                <span>A4 CV Generator (210 × 297 mm)</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center justify-center lg:justify-start gap-3">
                <FileText className="size-7 text-cyan-400" />
                <span>Generate, Preview &amp; Download My CV</span>
              </h2>
              <p className="text-base sm:text-lg lg:text-[19px] text-muted-foreground max-w-2xl leading-relaxed">
                Automatically compiled in standard A4 format from my verified
                experience, skills, projects, and education—ready to preview,
                print, or download as a real vector PDF.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Button
                type="button"
                size="lg"
                onClick={() => setCvOpen(true)}
                className="rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white hover:opacity-95 gap-2"
              >
                <Sparkles className="size-4" />
                <span>Generate CV</span>
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => setCvOpen(true)}
                className="rounded-xl border-cyan-500/40 bg-background/70 gap-2"
              >
                <Eye className="size-4 text-cyan-400" />
                <span>Preview CV</span>
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="rounded-xl border-purple-500/40 bg-background/70 gap-2"
              >
                {downloading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Download className="size-4 text-purple-400" />
                )}
                <span>Download PDF</span>
              </Button>

              <Button
                type="button"
                size="lg"
                variant="ghost"
                onClick={() => setCvOpen(true)}
                className="rounded-xl border border-border/60 bg-background/50 gap-2"
              >
                <Printer className="size-4" />
                <span>Print CV</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </SlideUp>

      <A4CvModal open={cvOpen} onOpenChange={setCvOpen} />
    </section>
  );
}
