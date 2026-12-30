import { z } from "zod";

export const assistantRequestSchema = z.object({
  question: z
    .string()
    .trim()
    .min(2, "Please enter a question (at least 2 characters).")
    .max(500, "Question must be 500 characters or less."),
});

export const assistantResponseSchema = z.object({
  answer: z.string().min(1),
  suggestedLinks: z
    .array(
      z.object({
        title: z.string(),
        href: z.string(),
        type: z.enum(["project", "blog"]),
      })
    )
    .max(4)
    .default([]),
});

export const blogAssistRequestSchema = z.object({
  title: z.string().trim().min(2, "Provide a draft title first.").max(200),
  content: z
    .string()
    .trim()
    .min(20, "Provide at least 20 characters of draft content.")
    .max(12000),
});

export const blogCopilotSchema = z.object({
  suggestedTitle: z.string().min(1),
  excerpt: z.string().min(1),
  tags: z.array(z.string()).min(1).max(6),
  summary: z.string().min(1),
});

export const projectAssistRequestSchema = z.object({
  title: z.string().trim().min(2, "Provide a project title first.").max(200),
  description: z
    .string()
    .trim()
    .min(10, "Provide at least 10 characters of project notes.")
    .max(6000),
  technology: z.string().optional().default(""),
});

export const projectCopilotSchema = z.object({
  polishedDescription: z.string().min(1),
  features: z.array(z.string()).min(1).max(6),
  technologies: z.array(z.string()).min(1).max(8),
});

export const insightsSchema = z.object({
  summary: z.string().min(1),
  recommendations: z
    .array(
      z.object({
        title: z.string(),
        rationale: z.string(),
        priority: z.enum(["high", "medium", "low"]),
      })
    )
    .min(1)
    .max(4),
});

export type AssistantResponse = z.infer<typeof assistantResponseSchema>;
export type BlogCopilotResponse = z.infer<typeof blogCopilotSchema>;
export type ProjectCopilotResponse = z.infer<typeof projectCopilotSchema>;
export type InsightsResponse = z.infer<typeof insightsSchema>;
