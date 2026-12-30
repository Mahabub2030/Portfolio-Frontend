"use client";

import { FolderGit2, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { PortfolioProject } from "../../../types/portfolio";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { AnimatedProjectCard } from "./AnimatedProjectCard";

const CATEGORY_FILTERS = [
  "All Projects",
  "Featured Projects",
  "Full Stack",
  "Frontend",
  "Backend",
];

export function DynamicProjectShowcase({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const dynamicTechs = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory =
        activeCategory === "All Projects" ||
        (activeCategory === "Featured Projects" && p.featured) ||
        p.category === activeCategory;

      const matchesTech =
        !activeTech ||
        p.technologies.some(
          (t) => t.toLowerCase() === activeTech.toLowerCase()
        );

      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.features.some((f) => f.toLowerCase().includes(q));

      return matchesCategory && matchesTech && matchesSearch;
    });
  }, [projects, search, activeCategory, activeTech]);

  const hasFilters =
    Boolean(search) || activeCategory !== "All Projects" || Boolean(activeTech);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Projects");
    setActiveTech(null);
  };

  return (
    <div className="space-y-6">
      {/* Search + Count Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl p-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects by name, feature, or technology..."
            className="pl-9 pr-9 bg-background/70 border-border/60"
            aria-label="Search projects"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 px-1">
          <Badge variant="secondary" className="text-xs font-medium">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </Badge>
          {hasFilters && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={clearFilters}
              className="h-8 text-xs"
            >
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((cat) => (
          <Button
            key={cat}
            type="button"
            size="sm"
            variant={activeCategory === cat ? "default" : "outline"}
            onClick={() => setActiveCategory(cat)}
            className="rounded-full h-8 text-xs"
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Dynamic Technology Filter Pills */}
      {dynamicTechs.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground mr-1">
            Filter by tech:
          </span>
          {dynamicTechs.map((tech) => {
            const isSelected = activeTech === tech;
            return (
              <Button
                key={tech}
                type="button"
                size="sm"
                variant={isSelected ? "secondary" : "ghost"}
                onClick={() => setActiveTech(isSelected ? null : tech)}
                className={`rounded-full h-7 px-2.5 text-[11px] border ${
                  isSelected
                    ? "border-cyan-500/50 bg-cyan-500/15 text-foreground"
                    : "border-border/50 text-muted-foreground"
                }`}
              >
                {tech}
              </Button>
            );
          })}
        </div>
      )}

      {/* Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-border/70 rounded-2xl bg-card/40">
          <FolderGit2 className="size-10 text-muted-foreground mb-3" />
          <h3 className="text-lg font-semibold">No matching projects found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            Try clearing your search or switching category/technology filters.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={clearFilters}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((project, idx) => (
            <AnimatedProjectCard
              key={project.id}
              project={project}
              index={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
}
