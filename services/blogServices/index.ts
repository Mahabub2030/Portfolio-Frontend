import { IBlog } from "../../types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

const getBaseApi = () => process.env.NEXT_PUBLIC_BASE_API;

export const getAllBlogs = async (): Promise<ApiResponse<IBlog[]>> => {
  const baseApi = getBaseApi();
  if (!baseApi) {
    return { success: false, data: [], message: "API base URL not configured" };
  }

  try {
    const res = await fetch(`${baseApi}/blog`, {
      next: {
        tags: ["BLOG"],
        revalidate: 60,
      },
    });

    if (!res.ok) {
      return { success: false, data: [], message: `Failed to fetch blogs (${res.status})` };
    }

    const data = await res.json();
    return {
      success: Boolean(data?.success ?? true),
      data: Array.isArray(data?.data) ? data.data : [],
      message: data?.message,
    };
  } catch (error) {
    console.error("getAllBlogs error:", error);
    return { success: false, data: [], message: "Unable to reach blog service" };
  }
};

export const getBlogBySlug = async (
  slug: string
): Promise<ApiResponse<IBlog | null>> => {
  const baseApi = getBaseApi();
  if (!baseApi) {
    return { success: false, data: null, message: "API base URL not configured" };
  }

  try {
    const res = await fetch(`${baseApi}/blog/${slug}`, {
      next: {
        tags: ["BLOG"],
        revalidate: 60,
      },
    });

    if (!res.ok) {
      return { success: false, data: null, message: `Failed to fetch blog (${res.status})` };
    }

    const data = await res.json();
    return {
      success: Boolean(data?.success ?? true),
      data: data?.data ?? null,
      message: data?.message,
    };
  } catch (error) {
    console.error("getBlogBySlug error:", error);
    return { success: false, data: null, message: "Unable to reach blog service" };
  }
};
