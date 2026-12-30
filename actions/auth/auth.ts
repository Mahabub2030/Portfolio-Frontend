"use server";

import { cookies } from "next/headers";

export const createLogin = async (loginData: {
  email: string;
  password: string;
}) => {
  const baseApi = process.env.NEXT_PUBLIC_BASE_API;

  if (!baseApi) {
    return {
      success: false,
      message: "API base URL is not configured",
    };
  }

  try {
    const res = await fetch(`${baseApi}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
      cache: "no-store",
    });

    const result = await res.json().catch(() => null);
    const token = result?.data?.token ?? result?.data?.accessToken;

    if (!res.ok || !result?.success || !token) {
      return {
        success: false,
        message: result?.message || "Invalid email or password",
      };
    }

    const isHttps = baseApi.startsWith("https://");
    const cookieStore = await cookies();

    cookieStore.set("token", token, {
      httpOnly: true,
      sameSite: isHttps ? "none" : "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return {
      success: true,
      message: result.message || "Login successful",
      data: {
        user: result.data.user,
      },
    };
  } catch (error) {
    console.error("Login error:", error);

    return {
      success: false,
      message: "Unable to reach authentication server",
    };
  }
};
