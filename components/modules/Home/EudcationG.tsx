"use client";

import { Award, GraduationCap } from "lucide-react";
import { getEducationData } from "../../../lib/data/portfolio";

export function Educations() {
  const educations = getEducationData();

  return (
    <div className="flex flex-col w-full p-6 md:p-8 space-y-6">
      <div className="flex items-center gap-3.5">
        <div className="size-12 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
          <GraduationCap className="size-6" />
        </div>
        <div>
          <h2 className="text-2xl lg:text-[26px] font-bold tracking-tight">
            Education &amp; Training
          </h2>
          <p className="text-sm text-muted-foreground">
            Academic Background &amp; Certifications
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-purple-400 before:via-blue-500/50 before:to-transparent">
        {educations.map((edu) => (
          <div
            key={edu.degree}
            className="relative p-5 md:p-6 rounded-2xl border border-border/60 bg-background/60 backdrop-blur-md space-y-2 hover:border-purple-500/40 transition-colors"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[21px] top-7 size-3 rounded-full bg-purple-400 ring-4 ring-background shadow-[0_0_12px_rgba(168,85,247,0.8)]"
            />
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-xl lg:text-[22px] font-bold text-foreground">
                {edu.degree}
              </h3>
              <span className="text-xs font-semibold px-3 py-1 rounded-full border border-border/70 bg-card/70 text-purple-500 dark:text-purple-400">
                {edu.period}
              </span>
            </div>
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              {edu.institution.includes("Programming Hero") && (
                <Award className="size-4 text-amber-400 shrink-0" />
              )}
              <span>{edu.institution}</span>
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-1">
              {edu.description}
            </p>
          </div>
        ))}
      </div>

      <div className="p-5 rounded-2xl border border-border/60 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 text-sm sm:text-base text-muted-foreground">
        Continuously advancing as a{" "}
        <span className="text-foreground font-semibold">
          Full Stack Developer
        </span>{" "}
        while expanding into{" "}
        <span className="text-cyan-400 font-semibold">
          Python, AI &amp; Machine Learning
        </span>
        .
      </div>
    </div>
  );
}
