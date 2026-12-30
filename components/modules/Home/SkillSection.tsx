"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";
import { getPortfolioSkills } from "../../../lib/data/portfolio";
import type { SkillStatus } from "../../../types/portfolio";
import { SlideUp } from "../../shared/MotionPrimitives";
import { TechLogo } from "../../shared/TechLogo";
import { Badge } from "../../ui/badge";
import { BorderBeam } from "../../ui/border-beam";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { BackendSkills } from "./BackendSkills";
import { FrontendSkills } from "./FrontendSkills";

const STATUS_BADGE_CLASS: Record<SkillStatus, string> = {
  Experienced:
    "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Familiar:
    "border-cyan-500/40 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  "Currently Learning":
    "border-purple-500/40 bg-purple-500/10 text-purple-600 dark:text-purple-400",
};

const SkillSection = () => {
  const categories = getPortfolioSkills();
  const [activeTab, setActiveTab] = useState<string>("all");

  const tabOptions = [
    { id: "all", label: "All Categories" },
    ...categories.map((c) => ({ id: c.id, label: c.title })),
    { id: "learning", label: "Currently Learning" },
  ];

  const marqueeTechs = categories.flatMap((c) => c.items);

  const visibleCategories =
    activeTab === "all"
      ? categories
      : activeTab === "learning"
      ? [
          {
            id: "learning",
            title: "Currently Learning",
            description:
              "Technologies and AI/ML foundations I am actively studying.",
            items: categories
              .flatMap((c) => c.items)
              .filter(
                (item, idx, arr) =>
                  item.status === "Currently Learning" &&
                  arr.findIndex((x) => x.name === item.name) === idx
              ),
          },
        ]
      : categories.filter((c) => c.id === activeTab);

  return (
    <section
      id="skills"
      className="relative py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1400px] mx-auto space-y-12">
        <SlideUp className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-cyan-400">
            <Sparkles className="size-4" />
            <span>Technology Stack &amp; Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight">
            Engineering Stack &amp;{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              AI Ecosystem
            </span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg lg:text-[19px] leading-relaxed">
            Production full-stack technologies paired with my active learning
            stack in Python, Machine Learning, and Generative AI.
          </p>
        </SlideUp>

        {/* Infinite Horizontal Logo Marquee */}
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 backdrop-blur-md py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex w-max animate-marquee gap-4 px-4">
            {[...marqueeTechs, ...marqueeTechs].map((tech, idx) => (
              <div
                key={`${tech.key}-${idx}`}
                className="group flex items-center gap-2.5 rounded-xl border border-border/50 bg-background/70 px-4 py-2 shrink-0 transition-all duration-200 hover:border-cyan-400/60 hover:scale-105 hover:shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)]"
              >
                <TechLogo
                  techKey={tech.key}
                  name={tech.name}
                  className="text-xl transition-transform duration-200 group-hover:scale-110"
                />
                <span className="text-xs font-medium whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          {tabOptions.map((tab) => (
            <Button
              key={tab.id}
              size="sm"
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id)}
              className="rounded-full text-xs h-8"
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Interactive Skill Categories */}
        <div className="space-y-8">
          {visibleCategories.map((category) => (
            <div key={category.id} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-border/50 pb-3">
                <div>
                  <h3 className="text-[22px] lg:text-2xl font-bold">{category.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {category.description}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {category.items.length} technologies
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                {category.items.map((tech) => (
                  <div
                    key={`${category.id}-${tech.name}`}
                    className="group relative rounded-2xl border border-border/60 bg-card/65 backdrop-blur-md p-4 flex flex-col items-start justify-between gap-3 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.3)]"
                  >
                    <div className="size-10 rounded-xl border border-border/60 bg-background/70 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <TechLogo
                        techKey={tech.key}
                        name={tech.name}
                        className="text-2xl"
                      />
                    </div>
                    <div className="space-y-1.5 w-full">
                      <p className="text-sm font-semibold truncate">
                        {tech.name}
                      </p>
                      <Badge
                        variant="outline"
                        className={`text-[10px] px-2 py-0 h-5 ${
                          STATUS_BADGE_CLASS[tech.status]
                        }`}
                      >
                        {tech.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Beam Visuals */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-10 pt-4">
          <Card className="relative w-full overflow-hidden bg-card/60 backdrop-blur-md border-border/60">
            <BackendSkills />
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-purple-500 to-transparent"
            />
            <BorderBeam
              duration={6}
              delay={3}
              size={400}
              borderWidth={2}
              className="from-transparent via-cyan-500 to-transparent"
            />
          </Card>
          <Card className="relative w-full overflow-hidden bg-card/60 backdrop-blur-md border-border/60">
            <FrontendSkills />
            <BorderBeam
              duration={6}
              size={400}
              className="from-transparent via-cyan-500 to-transparent"
            />
            <BorderBeam
              duration={6}
              delay={3}
              size={400}
              borderWidth={2}
              className="from-transparent via-purple-500 to-transparent"
            />
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SkillSection;
