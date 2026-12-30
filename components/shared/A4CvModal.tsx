"use client";

import {
  Download,
  FileText,
  Loader2,
  Printer,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { downloadA4CvPdf } from "../../lib/cv/generateCvPdf";
import {
  getEducationData,
  getExperienceData,
  getPortfolioProjects,
  getPortfolioSkills,
  getProfileData,
  getSocialLinks,
} from "../../lib/data/portfolio";
import { Button } from "../ui/button";

interface A4CvModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function A4CvModal({ open, onOpenChange }: A4CvModalProps) {
  const [zoom, setZoom] = useState(0.85);
  const [downloading, setDownloading] = useState(false);

  const profile = getProfileData();
  const socialLinks = getSocialLinks();
  const experiences = getExperienceData();
  const educations = getEducationData();
  const skillCategories = getPortfolioSkills();
  const projects = getPortfolioProjects();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="A4 CV Preview"
      className="fixed inset-0 z-[80] flex flex-col bg-slate-950/85 backdrop-blur-md"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/10 bg-slate-900/95 text-white shrink-0">
        <div className="flex items-center gap-2.5">
          <FileText className="size-5 text-cyan-400" />
          <div>
            <h2 className="text-sm sm:text-base font-semibold leading-none">
              Mahabub Alam — A4 CV Preview (210 × 297 mm)
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              ATS-Friendly Vector PDF &amp; Print Layout
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1 rounded-lg border border-white/15 bg-slate-800/80 px-1.5 py-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-7 text-white hover:bg-white/10"
              onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.1).toFixed(2)))}
              aria-label="Zoom out"
            >
              <ZoomOut className="size-3.5" />
            </Button>
            <span className="text-xs font-mono w-11 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-7 text-white hover:bg-white/10"
              onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
              aria-label="Zoom in"
            >
              <ZoomIn className="size-3.5" />
            </Button>
          </div>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={handlePrint}
            className="gap-1.5 border-white/20 bg-slate-800 text-white hover:bg-slate-700"
          >
            <Printer className="size-4" />
            <span className="hidden sm:inline">Print CV</span>
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="gap-1.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white hover:opacity-95"
          >
            {downloading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Download className="size-4" />
            )}
            <span>Download PDF</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            aria-label="Close CV preview"
            className="size-8 rounded-full text-white hover:bg-white/10"
          >
            <X className="size-4" />
          </Button>
        </div>
      </div>

      {/* Scrollable A4 Paper Viewport */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "top center",
          }}
          className="transition-transform duration-150"
        >
          {/* Exact A4 White Paper (210mm x min-height 297mm) */}
          <div
            id="cv-a4-print-root"
            className="w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[16mm] space-y-5 font-sans"
          >
            {/* Header */}
            <header className="flex items-start justify-between gap-6 border-b-2 border-sky-500 pb-4">
              <div className="space-y-1.5">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  {profile.name}
                </h1>
                <p className="text-sm font-semibold text-sky-700">
                  {profile.badge}
                </p>
                <div className="text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1 pt-1">
                  <span>{profile.email}</span>
                  <span>•</span>
                  <span>{profile.phone}</span>
                  <span>•</span>
                  <span>{profile.location}</span>
                </div>
                <div className="text-[11px] text-sky-700 flex flex-wrap gap-x-3 gap-y-1">
                  {socialLinks.map((link) => (
                    <span key={link.name}>{link.url}</span>
                  ))}
                </div>
              </div>

              <div className="relative size-24 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                <Image
                  src="/images/profile.jpg"
                  alt={profile.name}
                  fill
                  className="object-cover"
                />
              </div>
            </header>

            {/* Summary */}
            <section className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                Professional Summary
              </h2>
              <p className="text-xs leading-relaxed text-slate-700">
                {profile.introduction}
              </p>
            </section>

            {/* Experience */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                Experience
              </h2>
              {experiences.map((exp) => (
                <div key={exp.company} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      {exp.role} — {exp.company}
                    </h3>
                    <span className="text-[11px] font-medium text-slate-500 shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">{exp.location}</p>
                  <ul className="list-disc list-inside text-xs text-slate-700 space-y-0.5">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Technical Skills */}
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                Technical Skills
              </h2>
              <div className="space-y-1.5">
                {skillCategories.map((cat) => (
                  <p key={cat.id} className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-900">
                      {cat.title}:{" "}
                    </span>
                    {cat.items
                      .map((item) =>
                        item.status === "Currently Learning"
                          ? `${item.name} (Learning)`
                          : item.name
                      )
                      .join(", ")}
                  </p>
                ))}
              </div>
            </section>

            {/* Selected Projects */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                Projects
              </h2>
              <div className="space-y-2">
                {projects.map((proj) => (
                  <div key={proj.id} className="space-y-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xs font-bold text-slate-900">
                        {proj.title}
                      </h3>
                      <span className="text-[10px] font-medium text-sky-700 shrink-0">
                        {proj.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700 leading-snug">
                      {proj.shortDescription}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Tech: {proj.technologies.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                Education
              </h2>
              {educations.map((edu) => (
                <div key={edu.degree} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-slate-900">
                      {edu.degree}
                    </h3>
                    <span className="text-[11px] text-slate-500 shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {edu.institution}
                  </p>
                  <p className="text-[11px] text-slate-700">
                    {edu.description}
                  </p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
