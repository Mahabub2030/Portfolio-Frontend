import type { IBlog, IProject } from "../../types";

export function buildPortfolioAssistantPrompts(
  question: string,
  projects: IProject[],
  blogs: IBlog[]
) {
  const projectContext = projects.slice(0, 20).map((p) => ({
    title: p.title,
    slug: p.slug,
    href: `/project/${p.slug}`,
    description: p.description.slice(0, 280),
    technologies: p.technology,
    features: p.features?.slice(0, 5),
  }));

  const blogContext = blogs
    .filter((b) => b.status === "PUBLISHED")
    .slice(0, 20)
    .map((b) => ({
      title: b.title,
      slug: b.slug,
      href: `/blog/${b.slug}`,
      excerpt: b.excerpt.slice(0, 220),
      tags: b.tags,
      views: b.views,
    }));

  const systemInstruction = `You are the AI Portfolio Assistant for Mahabub ALam (Full Stack Developer & Data Analyst).
Answer visitor questions strictly using the verified portfolio data provided below.
Rules:
- Never invent projects, blogs, employers, metrics, or skills not present in the provided context.
- If the answer is not in the provided data, say so honestly and suggest contacting Mahabub via /contact.
- Return valid JSON matching: { "answer": string, "suggestedLinks": [{ "title": string, "href": string, "type": "project" | "blog" }] }.
- Only include suggestedLinks whose exact href appears in the provided context.`;

  const userPrompt = `Verified Projects:
${JSON.stringify(projectContext)}

Verified Published Blogs:
${JSON.stringify(blogContext)}

Visitor Question:
${question}`;

  return { systemInstruction, userPrompt };
}

export function buildBlogCopilotPrompts(title: string, content: string) {
  const systemInstruction = `You are an editorial AI assistant for a developer portfolio blog.
Based ONLY on the author's draft title and content, generate:
- suggestedTitle: a clear, engaging technical title
- excerpt: a concise 1-2 sentence summary (max 180 chars)
- tags: 3 to 5 relevant technical tags (single words or short phrases)
- summary: a brief editorial note on what the article covers
Return valid JSON matching: { "suggestedTitle": string, "excerpt": string, "tags": string[], "summary": string }.`;

  const userPrompt = `Draft Title: ${title}

Draft Content:
${content.slice(0, 8000)}`;

  return { systemInstruction, userPrompt };
}

export function buildProjectCopilotPrompts(
  title: string,
  description: string,
  technology: string
) {
  const systemInstruction = `You are a technical portfolio copywriter.
Based ONLY on the owner's project notes, generate:
- polishedDescription: a crisp, professional 2-3 sentence project description
- features: 3 to 5 concrete key features derived from the notes
- technologies: a clean list of technology names mentioned or directly implied
Do not invent capabilities not supported by the notes.
Return valid JSON matching: { "polishedDescription": string, "features": string[], "technologies": string[] }.`;

  const userPrompt = `Project Title: ${title}
Draft Description: ${description}
Technologies Mentioned: ${technology || "None specified"}`;

  return { systemInstruction, userPrompt };
}

export function buildInsightsPrompts(projects: IProject[], blogs: IBlog[]) {
  const metrics = {
    totalProjects: projects.length,
    totalBlogs: blogs.length,
    publishedBlogs: blogs.filter((b) => b.status === "PUBLISHED").length,
    draftBlogs: blogs.filter((b) => b.status !== "PUBLISHED").length,
    totalViews: blogs.reduce((sum, b) => sum + (b.views || 0), 0),
    topBlogTitles: blogs
      .slice()
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5)
      .map((b) => ({ title: b.title, views: b.views, tags: b.tags })),
    projectTechs: projects.flatMap((p) => p.technology || []).slice(0, 30),
  };

  const systemInstruction = `You are a portfolio strategy advisor.
Analyze the verified portfolio metrics below and provide actionable, realistic recommendations.
Never invent metrics that are not in the input.
Return valid JSON matching: { "summary": string, "recommendations": [{ "title": string, "rationale": string, "priority": "high" | "medium" | "low" }] }.`;

  const userPrompt = `Verified Portfolio Metrics:
${JSON.stringify(metrics)}`;

  return { systemInstruction, userPrompt };
}
