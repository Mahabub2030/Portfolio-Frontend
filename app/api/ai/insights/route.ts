import { NextRequest, NextResponse } from "next/server";
import {
  enforceRateLimit,
  handleAiError,
  requireDashboardAdmin,
} from "../../../../lib/ai/http";
import { buildInsightsPrompts } from "../../../../lib/ai/prompts";
import { generateStructuredWithGemini } from "../../../../lib/ai/provider";
import { insightsSchema } from "../../../../lib/ai/schemas";
import { getAllBlogs } from "../../../../services/blogServices";
import { getAllProjects } from "../../../../services/projectServices";

export async function POST(request: NextRequest) {
  const authError = await requireDashboardAdmin(request);
  if (authError) return authError;

  const rateLimited = enforceRateLimit(request, "insights", 10);
  if (rateLimited) return rateLimited;

  try {
    const [projectsRes, blogsRes] = await Promise.all([
      getAllProjects(),
      getAllBlogs(),
    ]);

    const { systemInstruction, userPrompt } = buildInsightsPrompts(
      projectsRes.data ?? [],
      blogsRes.data ?? []
    );

    const result = await generateStructuredWithGemini({
      systemInstruction,
      userPrompt,
      schema: insightsSchema,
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
