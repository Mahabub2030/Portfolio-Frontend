"use client";

import {
  Bot,
  Brain,
  Code2,
  Cpu,
  Layers,
  LineChart,
  Rocket,
  Sparkles,
} from "lucide-react";
import { getAiRoadmap } from "../../../lib/data/portfolio";
import { SlideUp, StaggerContainer, StaggerItem } from "../../shared/MotionPrimitives";
import { Badge } from "../../ui/badge";

const ICON_MAP = {
  code: Code2,
  cpu: Cpu,
  chart: LineChart,
  brain: Brain,
  layers: Layers,
  bot: Bot,
  rocket: Rocket,
};

export default function AiJourneySection() {
  const phases = getAiRoadmap();

  return (
    <section
      id="ai-journey"
      className="relative py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1400px] mx-auto space-y-12">
        <SlideUp className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-card/60 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-purple-400">
            <Sparkles className="size-4" />
            <span>AI Engineering Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight">
            From Full Stack Developer to{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              AI Engineer
            </span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg lg:text-[19px] leading-relaxed">
            My structured progression into Python, Data Analysis, Machine
            Learning, Deep Learning, Generative AI, and Production AI
            Engineering.
          </p>
        </SlideUp>

        {/* Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-7 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-purple-500/60 to-transparent"
          />

          <StaggerContainer className="space-y-6">
            {phases.map((item) => {
              const Icon = ICON_MAP[item.icon] || Code2;
              const isCurrent = item.status === "Currently Learning";

              return (
                <StaggerItem key={item.phase}>
                  <div className="relative pl-14 md:pl-20">
                    <div
                      className={`absolute left-1 md:left-3 top-5 size-9 rounded-full border flex items-center justify-center shadow-md ${
                        isCurrent
                          ? "bg-gradient-to-br from-cyan-500 to-purple-600 text-white border-cyan-300/60 shadow-cyan-500/30"
                          : "bg-card border-border/70 text-muted-foreground"
                      }`}
                    >
                      <Icon className="size-4" />
                    </div>

                    <div
                      className={`rounded-3xl border backdrop-blur-xl p-6 md:p-7 transition-all duration-300 ${
                        isCurrent
                          ? "border-cyan-500/50 bg-card/80 shadow-[0_0_32px_-10px_rgba(34,211,238,0.35)]"
                          : "border-border/60 bg-card/55 hover:border-purple-500/40"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                            {item.phase}
                          </span>
                          <h3 className="text-[22px] md:text-2xl font-bold">
                            {item.title}
                          </h3>
                        </div>

                        <Badge
                          variant="outline"
                          className={
                            isCurrent
                              ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-500 dark:text-cyan-300"
                              : "border-border/70 text-muted-foreground"
                          }
                        >
                          {item.status}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {item.topics.map((topic) => (
                          <span
                            key={topic}
                            className="px-3 py-1 rounded-full text-xs border border-border/60 bg-background/60 text-foreground/85"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
