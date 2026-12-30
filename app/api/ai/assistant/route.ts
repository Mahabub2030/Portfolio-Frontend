import { NextRequest, NextResponse } from "next/server";
import { enforceRateLimit, handleAiError } from "../../../../lib/ai/http";
import { buildPortfolioAssistantPrompts } from "../../../../lib/ai/prompts";
import { generateStructuredWithGemini } from "../../../../lib/ai/provider";
import {
  assistantRequestSchema,
  assistantResponseSchema,
} from "../../../../lib/ai/schemas";
import { getAllBlogs } from "../../../../services/blogServices";
import { getAllProjects } from "../../../../services/projectServices";

export async function POST(request: NextRequest) {
  const rateLimited = enforceRateLimit(request, "assistant", 12);
  if (rateLimited) return rateLimited;

  try {
    const body = await request.json().catch(() => null);
    const parsed = assistantRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Invalid request.",
        },
        { status: 400 }
      );
    }

    const [projectsRes, blogsRes] = await Promise.all([
      getAllProjects(),
      getAllBlogs(),
    ]);

    const { systemInstruction, userPrompt } = buildPortfolioAssistantPrompts(
      parsed.data.question,
      projectsRes.data ?? [],
      blogsRes.data ?? []
    );

    const result = await generateStructuredWithGemini({
      systemInstruction,
      userPrompt,
      schema: assistantResponseSchema,
      temperature: 0.25,
      maxOutputTokens: 768,
    });

    return NextResponse.json({
      success: true,
      data: result.data,
      meta: {
        model: result.model,
        usage: result.usage,
        aiGenerated: true,
      },
    });
  } catch (error) {
    return handleAiError(error);
  }
}
