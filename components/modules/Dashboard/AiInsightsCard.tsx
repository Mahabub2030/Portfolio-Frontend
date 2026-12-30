"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { InsightsResponse } from "../../../lib/ai/schemas";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";

export function AiInsightsCard() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [insights, setInsights] = useState<InsightsResponse | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/ai/insights", { method: "POST" });
      const json = await res.json();

      if (!res.ok || !json?.success) {
        setError(json?.message || "Failed to generate AI insights.");
        return;
      }

      setInsights(json.data);
    } catch {
      setError("Network error while generating AI insights.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-card/70 backdrop-blur-md border-border/60 shadow-sm">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg">AI Portfolio Insights</CardTitle>
            <Badge variant="outline" className="text-[10px] gap-1 border-purple-500/40 text-purple-400">
              <Sparkles className="size-2.5" />
              AI-Generated
            </Badge>
          </div>
          <CardDescription className="mt-1">
            On-demand strategic recommendations based on your verified portfolio metrics.
          </CardDescription>
        </div>

        <Button
          onClick={handleAnalyze}
          disabled={loading}
          size="sm"
          className="gap-1.5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:opacity-95 shrink-0"
        >
          {loading ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Sparkles className="size-3.5" />
          )}
          <span>{insights ? "Refresh Insights" : "Analyze Portfolio"}</span>
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {error && (
          <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
            {error}
          </div>
        )}

        {!insights && !loading && !error && (
          <p className="text-sm text-muted-foreground py-4 text-center border border-dashed border-border/70 rounded-lg">
            Click &ldquo;Analyze Portfolio&rdquo; to generate AI recommendations
            for your blogs and projects.
          </p>
        )}

        {insights && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-foreground/90">
              {insights.summary}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {insights.recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-border/60 bg-background/50 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold">{rec.title}</h4>
                    <Badge
                      variant="secondary"
                      className="text-[10px] uppercase"
                    >
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {rec.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
