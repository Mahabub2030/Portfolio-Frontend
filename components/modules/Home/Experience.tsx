"use client";

import { Briefcase } from "lucide-react";
import { getExperienceData } from "../../../lib/data/portfolio";

export function Experience() {
  const experiences = getExperienceData();

  return (
    <div className="flex flex-col w-full p-6 md:p-8 space-y-6">
      <div className="flex items-center gap-3.5">
        <div className="size-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
          <Briefcase className="size-6" />
        </div>
        <div>
          <h2 className="text-2xl lg:text-[26px] font-bold tracking-tight">
            Professional Experience
          </h2>
          <p className="text-sm text-muted-foreground">
            Professional Roles &amp; Data Operations
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500/50 before:to-transparent">
        {experiences.map((exp) => (
          <div
            key={exp.company}
            className="relative p-5 md:p-6 rounded-2xl border border-border/60 bg-background/60 backdrop-blur-md space-y-3 hover:border-cyan-500/40 transition-colors"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[21px] top-7 size-3 rounded-full bg-cyan-400 ring-4 ring-background shadow-[0_0_12px_rgba(34,211,238,0.8)]"
            />
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-xl lg:text-[22px] font-bold text-foreground">
                  {exp.company}
                </h3>
                <p className="text-sm text-muted-foreground">{exp.location}</p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full border border-border/70 bg-card/70 text-cyan-500 dark:text-cyan-400">
                {exp.period}
              </span>
            </div>

            <p className="text-base font-semibold text-foreground/90">
              Position: {exp.role}
            </p>

            <ul className="text-sm sm:text-base text-muted-foreground list-disc list-inside space-y-1.5 leading-relaxed">
              {exp.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
