"use client";

import { Check, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BlogCopilotResponse } from "../../../lib/ai/schemas";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";

interface BlogAiCopilotProps {
  title: string;
  content: string;
  onApply: (suggestion: BlogCopilotResponse) => void;
}

export function BlogAiCopilot({ title, content, onApply }: BlogAiCopilotProps) {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<BlogCopilotResponse | null>(null);

  const handleGenerate = async () => {
    if (title.trim().length < 2 || content.trim().length < 20) {
      toast.error("Enter a draft title and at least 20 characters of content first.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/ai/blog-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      const json = await res.json();
      if (!res.ok || !json?.success) {
        toast.error(json?.message || "AI generation failed.");
        return;
      }

      setSuggestion(json.data);
      toast.success("AI draft suggestions ready for review.");
    } catch {
      toast.error("Network error while contacting AI copilot.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-purple-500/5 p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-cyan-500" />
          <span className="text-sm font-semibold">AI Blog Copilot</span>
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
          className="gap-1.5 border-cyan-500/40"
        >
          {loading ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Sparkles className="size-3.5 text-cyan-500" />
          )}
          <span>Generate Excerpt &amp; Tags</span>
        </Button>
      </div>

      {suggestion && (
        <div className="space-y-2 pt-2 border-t border-border/60 text-xs">
          <p>
            <span className="font-semibold">Suggested Title:</span>{" "}
            {suggestion.suggestedTitle}
          </p>
          <p>
            <span className="font-semibold">Suggested Excerpt:</span>{" "}
            {suggestion.excerpt}
          </p>
          <p>
            <span className="font-semibold">Suggested Tags:</span>{" "}
            {suggestion.tags.join(", ")}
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
