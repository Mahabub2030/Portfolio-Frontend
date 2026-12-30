"use client";

import { FolderGit2, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { IProject } from "../../../types";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import ProjectCard from "./ProjectCard";

export function ProjectCatalog({ projects }: { projects: IProject[] }) {
  const [query, setQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "title">("newest");

  const allTechs = useMemo(() => {
    const techSet = new Set<string>();
    projects.forEach((p) =>
      p.technology
        ?.flatMap((t) => t.split(","))
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((t) => techSet.add(t))
    );
    return Array.from(techSet).slice(0, 12);
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => {
        const techs = p.technology
          ?.flatMap((t) => t.split(","))
          .map((t) => t.trim().toLowerCase());
        const matchesQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          techs?.some((t) => t.includes(q));
        const matchesTech =
          selectedTech === "ALL" ||
          techs?.some((t) => t === selectedTech.toLowerCase());
        return matchesQuery && matchesTech;
      })
      .sort((a, b) => {
        if (sortBy === "title") return a.title.localeCompare(b.title);
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
  }, [projects, query, selectedTech, sortBy]);

  return (
    <div className="space-y-6">
      {/* Search & Sort Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-card/60 backdrop-blur-md border border-border/60 rounded-xl p-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by name, description, or technology..."
            className="pl-9 pr-9 bg-background/60 border-border/60"
            aria-label="Search projects"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <Select
          value={sortBy}
          onValueChange={(v) => setSortBy(v as "newest" | "title")}
        >
          <SelectTrigger className="w-full sm:w-44 bg-background/60 border-border/60">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="title">Title (A–Z)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Technology Filter Pills */}
      {allTechs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={selectedTech === "ALL" ? "default" : "outline"}
            onClick={() => setSelectedTech("ALL")}
            className="rounded-full h-7 text-xs"
          >
            All ({projects.length})
          </Button>
          {allTechs.map((tech) => (
            <Button
              key={tech}
              size="sm"
              variant={selectedTech === tech ? "default" : "outline"}
              onClick={() => setSelectedTech(tech)}
              className="rounded-full h-7 text-xs"
            >
              {tech}
            </Button>
          ))}
        </div>
      )}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-border/70 rounded-2xl bg-card/40">
          <FolderGit2 className="size-10 text-muted-foreground mb-3" />
          <h3 className="text-lg font-semibold">No matching projects found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            Try adjusting your search query or clearing the technology filter.
          </p>
          {(query || selectedTech !== "ALL") && (
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setQuery("");
                setSelectedTech("ALL");
              }}
            >
              Reset Filters
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
