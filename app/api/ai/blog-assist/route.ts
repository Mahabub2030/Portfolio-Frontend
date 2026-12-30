import { NextRequest, NextResponse } from "next/server";
import {
  enforceRateLimit,
  handleAiError,
  requireDashboardAdmin,
} from "../../../../lib/ai/http";
import { buildBlogCopilotPrompts } from "../../../../lib/ai/prompts";
import { generateStructuredWithGemini } from "../../../../lib/ai/provider";
import {
  blogAssistRequestSchema,
  blogCopilotSchema,
} from "../../../../lib/ai/schemas";

export async function POST(request: NextRequest) {
  const authError = await requireDashboardAdmin(request);
  if (authError) return authError;

  const rateLimited = enforceRateLimit(request, "blog-assist", 15);
  if (rateLimited) return rateLimited;

  try {
    const body = await request.json().catch(() => null);
    const parsed = blogAssistRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Invalid blog draft input.",
        },
        { status: 400 }
      );
    }

    const { systemInstruction, userPrompt } = buildBlogCopilotPrompts(
      parsed.data.title,
      parsed.data.content
    );

    const result = await generateStructuredWithGemini({
      systemInstruction,
      userPrompt,
      schema: blogCopilotSchema,
      temperature: 0.35,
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
