import { IProject } from "../../types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

const getBaseApi = () => process.env.NEXT_PUBLIC_BASE_API;

export const getAllProjects = async (): Promise<ApiResponse<IProject[]>> => {
  const baseApi = getBaseApi();
  if (!baseApi) {
    return { success: false, data: [], message: "API base URL not configured" };
  }

  try {
    const res = await fetch(`${baseApi}/project`, {
      next: {
        tags: ["PROJECT"],
        revalidate: 60,
      },
    });

    if (!res.ok) {
      return { success: false, data: [], message: `Failed to fetch projects (${res.status})` };
    }

    const data = await res.json();
    return {
      success: Boolean(data?.success ?? true),
      data: Array.isArray(data?.data) ? data.data : [],
      message: data?.message,
    };
  } catch (error) {
    console.error("getAllProjects error:", error);
    return { success: false, data: [], message: "Unable to reach project service" };
  }
};

export const getProjectById = async (
  slug: string
): Promise<ApiResponse<IProject | null>> => {
  const baseApi = getBaseApi();
  if (!baseApi) {
    return { success: false, data: null, message: "API base URL not configured" };
  }

  try {
    const res = await fetch(`${baseApi}/project/${slug}`, {
      next: {
        tags: ["PROJECT"],
        revalidate: 60,
      },
    });

    if (!res.ok) {
      return { success: false, data: null, message: `Failed to fetch project (${res.status})` };
    }

    const data = await res.json();
    return {
      success: Boolean(data?.success ?? true),
      data: data?.data ?? null,
      message: data?.message,
    };
  } catch (error) {
    console.error("getProjectById error:", error);
    return { success: false, data: null, message: "Unable to reach project service" };
  }
};
