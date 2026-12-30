"use client";

import { Check, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProjectCopilotResponse } from "../../../lib/ai/schemas";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";

interface ProjectAiCopilotProps {
  title: string;
  description: string;
  technology: string;
  onApply: (suggestion: ProjectCopilotResponse) => void;
}

export function ProjectAiCopilot({
  title,
  description,
  technology,
  onApply,
}: ProjectAiCopilotProps) {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<ProjectCopilotResponse | null>(
    null
  );

  const handleGenerate = async () => {
    if (title.trim().length < 2 || description.trim().length < 10) {
      toast.error("Enter a project title and at least 10 characters of description first.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/ai/project-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, technology }),
      });

      const json = await res.json();
      if (!res.ok || !json?.success) {
        toast.error(json?.message || "AI generation failed.");
        return;
      }

      setSuggestion(json.data);
      toast.success("AI project suggestions ready for review.");
    } catch {
      toast.error("Network error while contacting AI copilot.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-purple-500/30 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5 p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-purple-500" />
          <span className="text-sm font-semibold">AI Project Copilot</span>
          <Badge variant="outline" className="text-[10px]">
            Human Review Required
          </Badge>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={handleGenerate}
          disabled={loading}
          className="gap-1.5 border-purple-500/40"
        >
          {loading ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Sparkles className="size-3.5 text-purple-500" />
          )}
          <span>Polish Description &amp; Features</span>
        </Button>
      </div>

      {suggestion && (
        <div className="space-y-2 pt-2 border-t border-border/60 text-xs">
          <p>
            <span className="font-semibold">Polished Description:</span>{" "}
            {suggestion.polishedDescription}
          </p>
          <p>
            <span className="font-semibold">Extracted Features:</span>{" "}
            {suggestion.features.join(", ")}
          </p>
          <p>
            <span className="font-semibold">Suggested Technologies:</span>{" "}
            {suggestion.technologies.join(", ")}
          </p>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              onApply(suggestion);
              toast.success("Applied AI suggestions to form.");
            }}
            className="gap-1.5 mt-1"
          >
            <Check className="size-3.5" />
            <span>Apply to Form</span>
          </Button>
        </div>
      )}
    </div>
  );
}
