import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";

  if (!token) {
    return NextResponse.redirect(loginUrl);
  }

  const secretKey = process.env.JWT_ACCESS_SECRET;
  if (secretKey) {
    try {
      const secret = new TextEncoder().encode(secretKey);
      const { payload } = await jwtVerify(token, secret);
      if (payload.role && payload.role !== "ADMIN") {
        const unauthorizedUrl = request.nextUrl.clone();
        unauthorizedUrl.pathname = "/unauthorized";
        return NextResponse.redirect(unauthorizedUrl);
      }
    } catch {
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete("token");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
