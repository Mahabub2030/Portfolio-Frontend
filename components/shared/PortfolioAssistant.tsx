"use client";

import { ArrowUpRight, Bot, Loader2, Send, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AssistantResponse } from "../../lib/ai/schemas";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const STARTER_QUESTIONS = [
  "What Next.js or full-stack projects has Mahabub built?",
  "Summarize Mahabub's recent blog topics.",
  "What technologies does Mahabub specialize in?",
];

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AssistantResponse | null>(null);
  const [lastQuestion, setLastQuestion] = useState<string | null>(null);

  const askAssistant = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (trimmed.length < 2 || loading) return;

    setLoading(true);
    setError(null);
    setLastQuestion(trimmed);

    try {
      const res = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });

      const json = await res.json();
      if (!res.ok || !json?.success) {
        setError(json?.message || "Unable to get an AI response right now.");
        setResult(null);
        return;
      }

      setResult(json.data);
      setQuestion("");
    } catch {
      setError("Network error while contacting the AI assistant.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <Button
          onClick={() => setOpen(true)}
          className="rounded-full h-12 px-5 shadow-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white hover:opacity-95 gap-2 border border-white/15"
        >
          <Sparkles className="size-4" />
          <span className="font-medium">Ask AI</span>
        </Button>
      ) : (
        <div className="w-[calc(100vw-2.5rem)] sm:w-96 rounded-2xl border border-border/70 bg-card/95 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/60 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10">
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white">
                <Bot className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-none">
                  Portfolio AI Assistant
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Grounded in verified projects &amp; blogs
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 rounded-full"
              onClick={() => setOpen(false)}
              aria-label="Close AI assistant"
            >
              <X className="size-4" />
            </Button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto text-sm">
            {!result && !loading && !error && (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">
                  Ask anything about Mahabub&apos;s projects, tech stack, or
                  articles:
                </p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => askAssistant(q)}
                      className="text-left text-xs px-3 py-2 rounded-lg border border-border/60 bg-background/60 hover:border-cyan-500/50 hover:bg-accent/40 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {lastQuestion && (loading || result || error) && (
              <div className="rounded-lg bg-muted/50 px-3 py-2 text-xs text-foreground/90">
                <span className="font-semibold">You:</span> {lastQuestion}
              </div>
            )}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground py-4">
                <Loader2 className="size-4 animate-spin text-cyan-500" />
                <span>Searching verified portfolio data...</span>
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
                {error}
              </div>
            )}

            {result && !loading && (
              <div className="space-y-3">
                <div className="flex items-center gap-1.5">
                  <Badge variant="secondary" className="text-[10px] gap-1">
                    <Sparkles className="size-2.5 text-cyan-500" />
                    AI-generated response
                  </Badge>
                </div>
                <p className="text-sm leading-relaxed text-foreground whitespace-pre-line">
                  {result.answer}
                </p>

                {result.suggestedLinks?.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-border/60">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Related Portfolio Links
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {result.suggestedLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between px-3 py-2 rounded-lg border border-border/60 bg-background/60 hover:border-cyan-500/50 text-xs font-medium transition-colors"
                        >
                          <span className="truncate pr-2">{link.title}</span>
                          <ArrowUpRight className="size-3.5 shrink-0 text-cyan-500" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              askAssistant(question);
            }}
            className="p-3 border-t border-border/60 flex items-center gap-2 bg-background/60"
          >
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about projects or blogs..."
              className="h-9 text-xs bg-background/80"
              disabled={loading}
              aria-label="Ask AI question"
            />
            <Button
              type="submit"
              size="icon"
              className="size-9 shrink-0"
              disabled={loading || question.trim().length < 2}
              aria-label="Send question"
            >
              <Send className="size-3.5" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
