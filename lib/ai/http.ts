import { NextRequest, NextResponse } from "next/server";
import { getAdminData } from "../../helpers/getAdminData";
import { AiProviderError } from "./provider";
import { checkRateLimit } from "./rateLimit";

export function getClientKey(request: NextRequest, scope: string): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "local";
  return `${scope}:${ip}`;
}

export function enforceRateLimit(
  request: NextRequest,
  scope: string,
  limit = 15
): NextResponse | null {
  const result = checkRateLimit(getClientKey(request, scope), limit, 60_000);
  if (!result.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `Rate limit exceeded. Please wait ${result.retryAfterSeconds}s and try again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(result.retryAfterSeconds) },
      }
    );
  }
  return null;
}

export async function requireDashboardAdmin(
  request: NextRequest
): Promise<NextResponse | null> {
  const token = request.cookies.get("token")?.value;
  if (!token) {
    return NextResponse.json(
      { success: false, message: "Authentication required." },
      { status: 401 }
    );
  }

  if (process.env.JWT_SECRET) {
    const admin = await getAdminData();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Invalid or expired session." },
        { status: 401 }
      );
    }
  }

  return null;
}

export function handleAiError(error: unknown): NextResponse {
  if (error instanceof AiProviderError) {
    return NextResponse.json(
      {
        success: false,
        code: error.code,
        message: error.message,
      },
      { status: error.status }
    );
  }

  console.error("Unexpected AI route error:", error);
  return NextResponse.json(
    {
      success: false,
      code: "INTERNAL_ERROR",
      message: "An unexpected error occurred while generating AI output.",
    },
    { status: 500 }
  );
}
