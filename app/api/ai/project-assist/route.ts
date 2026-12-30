import { NextRequest, NextResponse } from "next/server";
import {
  enforceRateLimit,
  handleAiError,
  requireDashboardAdmin,
} from "../../../../lib/ai/http";
import { buildProjectCopilotPrompts } from "../../../../lib/ai/prompts";
import { generateStructuredWithGemini } from "../../../../lib/ai/provider";
import {
  projectAssistRequestSchema,
  projectCopilotSchema,
} from "../../../../lib/ai/schemas";

export async function POST(request: NextRequest) {
  const authError = await requireDashboardAdmin(request);
  if (authError) return authError;

  const rateLimited = enforceRateLimit(request, "project-assist", 15);
  if (rateLimited) return rateLimited;

  try {
    const body = await request.json().catch(() => null);
    const parsed = projectAssistRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            parsed.error.issues[0]?.message || "Invalid project draft input.",
        },
        { status: 400 }
      );
    }

    const { systemInstruction, userPrompt } = buildProjectCopilotPrompts(
      parsed.data.title,
      parsed.data.description,
      parsed.data.technology
    );

    const result = await generateStructuredWithGemini({
      systemInstruction,
      userPrompt,
      schema: projectCopilotSchema,
      temperature: 0.3,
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
