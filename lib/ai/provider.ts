import { z } from "zod";

export interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface AiGenerationResult<T> {
  data: T;
  model: string;
  usage: TokenUsage;
}

export class AiProviderError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 500, code = "AI_PROVIDER_ERROR") {
    super(message);
    this.name = "AiProviderError";
    this.status = status;
    this.code = code;
  }
}

const DEFAULT_MODEL = "gemini-2.5-flash";
const DEFAULT_TIMEOUT_MS = 15_000;
const MAX_RETRIES = 2;

function extractJsonText(raw: string): string {
  const trimmed = raw.trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fencedMatch?.[1]) {
    return fencedMatch[1].trim();
  }
  return trimmed;
}

/**
 * Calls Google Gemini generateContent REST API with timeout, retries,
 * token usage extraction, and strict Zod schema validation.
 */
export async function generateStructuredWithGemini<T extends z.ZodTypeAny>({
  systemInstruction,
  userPrompt,
  schema,
  temperature = 0.3,
  maxOutputTokens = 1024,
}: {
  systemInstruction: string;
  userPrompt: string;
  schema: T;
  temperature?: number;
  maxOutputTokens?: number;
}): Promise<AiGenerationResult<z.infer<T>>> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new AiProviderError(
      "GEMINI_API_KEY is not configured on the server.",
      503,
      "AI_NOT_CONFIGURED"
    );
  }

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  let lastError: unknown;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: userPrompt }],
            },
          ],
          generationConfig: {
            temperature,
            maxOutputTokens,
            responseMimeType: "application/json",
          },
        }),
      });

      clearTimeout(timer);

      if (!res.ok) {
        const isRetryable = res.status === 429 || res.status >= 500;
        const errBody = await res.text().catch(() => "");
        if (isRetryable && attempt < MAX_RETRIES) {
          await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
          continue;
        }
        throw new AiProviderError(
          `Gemini API request failed (${res.status}). ${errBody.slice(0, 160)}`,
          res.status === 429 ? 429 : 502,
          res.status === 429 ? "RATE_LIMITED" : "UPSTREAM_ERROR"
        );
      }

      const json = await res.json();
      const rawText =
        json?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

      if (!rawText) {
        throw new AiProviderError(
          "Gemini returned an empty response.",
          502,
          "EMPTY_RESPONSE"
        );
      }

      const parsedJson = JSON.parse(extractJsonText(rawText));
      const validated = schema.safeParse(parsedJson);

      if (!validated.success) {
        throw new AiProviderError(
          "AI response did not match the expected structure.",
          502,
          "INVALID_AI_SCHEMA"
        );
      }

      const usageMeta = json?.usageMetadata ?? {};
      const usage: TokenUsage = {
        promptTokens: Number(usageMeta.promptTokenCount ?? 0),
        completionTokens: Number(usageMeta.candidatesTokenCount ?? 0),
        totalTokens: Number(usageMeta.totalTokenCount ?? 0),
      };

      console.info(
        `[AI Usage] model=${model} prompt=${usage.promptTokens} completion=${usage.completionTokens} total=${usage.totalTokens}`
      );

      return {
        data: validated.data,
        model,
        usage,
      };
    } catch (error) {
      clearTimeout(timer);
      lastError = error;

      if (error instanceof AiProviderError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        if (attempt < MAX_RETRIES) {
          continue;
        }
        throw new AiProviderError(
          "AI request timed out. Please try again.",
          504,
          "AI_TIMEOUT"
        );
      }

      if (attempt < MAX_RETRIES) {
        await new Promise((r) => setTimeout(r, 300 * (attempt + 1)));
        continue;
      }
    }
  }

  throw new AiProviderError(
    lastError instanceof Error ? lastError.message : "AI generation failed.",
    500,
    "AI_FAILURE"
  );
}
