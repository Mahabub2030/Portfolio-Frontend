"use client";

import { FileText, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { IBlog } from "../../../types";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import BlogCard from "./BlogCard";

export function BlogCatalog({ blogs }: { blogs: IBlog[] }) {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "views" | "title">("newest");

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    blogs.forEach((b) => b.tags?.forEach((t) => tagSet.add(t.trim())));
    return Array.from(tagSet).filter(Boolean).slice(0, 12);
  }, [blogs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs
      .filter((b) => {
        const matchesQuery =
          !q ||
          b.title.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q) ||
          b.tags?.some((t) => t.toLowerCase().includes(q));
        const matchesTag =
          selectedTag === "ALL" ||
          b.tags?.some((t) => t.toLowerCase() === selectedTag.toLowerCase());
        return matchesQuery && matchesTag;
      })
      .sort((a, b) => {
        if (sortBy === "views") return (b.views || 0) - (a.views || 0);
        if (sortBy === "title") return a.title.localeCompare(b.title);
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
  }, [blogs, query, selectedTag, sortBy]);

  return (
    <div className="space-y-6">
      {/* Search & Sort Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-card/60 backdrop-blur-md border border-border/60 rounded-xl p-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by title, topic, or tag..."
            className="pl-9 pr-9 bg-background/60 border-border/60"
            aria-label="Search blogs"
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
          onValueChange={(v) => setSortBy(v as "newest" | "views" | "title")}
        >
          <SelectTrigger className="w-full sm:w-44 bg-background/60 border-border/60">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="views">Most Viewed</SelectItem>
            <SelectItem value="title">Title (A–Z)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tag Filter Pills */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={selectedTag === "ALL" ? "default" : "outline"}
            onClick={() => setSelectedTag("ALL")}
            className="rounded-full h-7 text-xs"
          >
            All ({blogs.length})
          </Button>
          {allTags.map((tag) => (
            <Button
              key={tag}
              size="sm"
              variant={selectedTag === tag ? "default" : "outline"}
              onClick={() => setSelectedTag(tag)}
              className="rounded-full h-7 text-xs"
            >
              {tag}
            </Button>
          ))}
        </div>
      )}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-border/70 rounded-2xl bg-card/40">
          <FileText className="size-10 text-muted-foreground mb-3" />
          <h3 className="text-lg font-semibold">No matching articles found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            Try adjusting your search query or clearing the selected tag filter.
          </p>
          {(query || selectedTag !== "ALL") && (
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setQuery("");
                setSelectedTag("ALL");
              }}
            >
              Reset Filters
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}
