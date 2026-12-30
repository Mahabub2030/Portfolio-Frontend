import assert from "node:assert/strict";
import test from "node:test";
import {
  getAiRoadmap,
  getPortfolioProjectBySlug,
  getPortfolioProjects,
  getPortfolioSkills,
} from "../data/portfolio";
import { buildPortfolioAssistantPrompts } from "./prompts";
import { checkRateLimit } from "./rateLimit";
import {
  assistantRequestSchema,
  assistantResponseSchema,
  blogCopilotSchema,
  insightsSchema,
  projectCopilotSchema,
} from "./schemas";

test("assistantRequestSchema rejects empty or too-short questions", () => {
  const res = assistantRequestSchema.safeParse({ question: "a" });
  assert.equal(res.success, false);
});

test("assistantResponseSchema validates structured assistant output", () => {
  const res = assistantResponseSchema.safeParse({
    answer: "Mahabub built a Portfolio app using Next.js.",
    suggestedLinks: [
      { title: "Portfolio", href: "/project/portfolio", type: "project" },
    ],
  });
  assert.equal(res.success, true);
});

test("blogCopilotSchema, projectCopilotSchema, insightsSchema validate expected payloads", () => {
  assert.equal(
    blogCopilotSchema.safeParse({
      suggestedTitle: "Next.js App Router Guide",
      excerpt: "Learn App Router patterns.",
      tags: ["Next.js", "React"],
      summary: "Covers server components and actions.",
    }).success,
    true
  );

  assert.equal(
    projectCopilotSchema.safeParse({
      polishedDescription: "A full-stack portfolio application.",
      features: ["Auth", "CMS"],
      technologies: ["Next.js", "TypeScript"],
    }).success,
    true
  );

  assert.equal(
    insightsSchema.safeParse({
      summary: "Strong project coverage.",
      recommendations: [
        {
          title: "Publish draft posts",
          rationale: "Increases organic reach.",
          priority: "high",
        },
      ],
    }).success,
    true
  );
});

test("checkRateLimit enforces limit within window", () => {
  const key = `test-key-${Date.now()}`;
  const first = checkRateLimit(key, 2, 60_000);
  const second = checkRateLimit(key, 2, 60_000);
  const third = checkRateLimit(key, 2, 60_000);

  assert.equal(first.allowed, true);
  assert.equal(second.allowed, true);
  assert.equal(third.allowed, false);
  assert.ok(third.retryAfterSeconds >= 1);
});

test("buildPortfolioAssistantPrompts only includes published blogs", () => {
  const { userPrompt } = buildPortfolioAssistantPrompts(
    "What blogs exist?",
    [],
    [
      {
        id: 1,
        title: "Published Post",
        slug: "published-post",
        excerpt: "Visible",
        content: "Content",
        thumbnail: "",
        tags: ["Next.js"],
        views: 10,
        status: "PUBLISHED",
        author: { id: 1, name: "Mahabub", email: "m@example.com" },
        createdAt: "2026-01-01",
        updateAt: "2026-01-01",
        isFeatured: false,
      },
      {
        id: 2,
        title: "Secret Draft",
        slug: "secret-draft",
        excerpt: "Hidden",
        content: "Content",
        thumbnail: "",
        tags: [],
        views: 0,
        status: "DRAFT",
        author: { id: 1, name: "Mahabub", email: "m@example.com" },
        createdAt: "2026-01-01",
        updateAt: "2026-01-01",
        isFeatured: false,
      },
    ]
  );

  assert.ok(userPrompt.includes("Published Post"));
  assert.equal(userPrompt.includes("Secret Draft"), false);
});

test("portfolio JSON loaders return valid projects, skills, and AI roadmap", () => {
  const projects = getPortfolioProjects();
  assert.equal(projects.length, 6);
  assert.ok(getPortfolioProjectBySlug("employee-management-system"));
  assert.ok(getPortfolioProjectBySlug("eventhive-api"));

  const skills = getPortfolioSkills();
  assert.equal(skills.length, 5);

  const roadmap = getAiRoadmap();
  assert.equal(roadmap.length, 7);
  assert.equal(roadmap[0].status, "Currently Learning");
});
