import { Metadata } from "next";
import { DynamicProjectShowcase } from "../../../components/modules/Project/DynamicProjectShowcase";
import { getPortfolioProjects } from "../../../lib/data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Mahabub Alam — Full Stack Developer",
  description:
    "Explore full-stack, backend, and frontend projects built by Mahabub Alam with React, Next.js, TypeScript, Node.js, Express.js, MongoDB, and PostgreSQL.",
};

export default function ProjectsPage() {
  const projects = getPortfolioProjects();

  return (
    <div className="py-12 md:py-16 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 space-y-10">
      <div className="text-center space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          All{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Projects
          </span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Filter by category, technology, or search across my full-stack and
          backend engineering work.
        </p>
      </div>

      <DynamicProjectShowcase projects={projects} />
    </div>
  );
}
