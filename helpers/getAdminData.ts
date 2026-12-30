import { jwtVerify } from "jose";
import { cookies } from "next/headers";

export const getAdminData = async () => {
  const rawSecret = process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET;
  if (!rawSecret) {
    console.error("JWT secret is not configured in Next.js env");
    return null;
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) return null;

    const secret = new TextEncoder().encode(rawSecret);
    const { payload } = await jwtVerify(token, secret);

    if (payload.role !== "ADMIN") {
      return null;
    }

    return payload;
  } catch (error) {
    console.error("Failed to verify token:", error);
    return null;
  }
};
