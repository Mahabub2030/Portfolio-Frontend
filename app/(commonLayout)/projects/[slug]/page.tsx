import {
  ArrowLeft,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Server,
  Sparkles,
} from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { AnimatedProjectCard } from "../../../../components/modules/Project/AnimatedProjectCard";
import { TechLogo } from "../../../../components/shared/TechLogo";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card";
import {
  getPortfolioProjectBySlug,
  getPortfolioProjects,
} from "../../../../lib/data/portfolio";

export const generateStaticParams = async () => {
  return getPortfolioProjects().map((project) => ({
    slug: project.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const project = getPortfolioProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | Mahabub Alam`,
    description: project.shortDescription,
  };
};

export default async function ProjectSlugDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getPortfolioProjects()
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <article className="py-12 md:py-16 px-4 md:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      {/* Back link */}
      <div>
        <Button asChild variant="ghost" size="sm" className="gap-1.5 -ml-2">
          <Link href="/projects">
            <ArrowLeft className="size-4" />
            <span>Back to Projects</span>
          </Link>
        </Button>
      </div>

      {/* Header */}
      <header className="space-y-5 rounded-3xl border border-border/60 bg-card/70 backdrop-blur-xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{project.category}</Badge>
          <Badge variant="outline" className="border-cyan-500/40 text-cyan-400">
            {project.developmentStatus}
          </Badge>
          <Badge variant="outline">{project.projectType}</Badge>
          {project.featured && (
            <Badge
              variant="outline"
              className="border-amber-500/50 bg-amber-500/10 text-amber-500 dark:text-amber-300 gap-1"
            >
              <Sparkles className="size-3" />
              Featured
            </Badge>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          {project.fullDescription}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <Button asChild className="gap-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="size-4" />
                <span>Live Demo</span>
              </a>
            </Button>
          )}
          {project.apiUrl && (
            <Button asChild variant="outline" className="gap-2 border-cyan-500/40">
              <a
                href={project.apiUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="size-4 text-cyan-400" />
                <span>API Endpoint</span>
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="outline" className="gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="size-4" />
                <span>GitHub Repository</span>
              </a>
            </Button>
          )}
        </div>
      </header>

      {/* Screenshots Gallery (only rendered when available) */}
      {project.screenshots.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Screenshots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.screenshots.map((src, idx) => (
              <div
                key={idx}
                className="relative h-64 rounded-2xl overflow-hidden border border-border/60"
              >
                <Image
                  src={src}
                  alt={`${project.title} screenshot ${idx + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technology Stack */}
      <Card className="bg-card/70 backdrop-blur-xl border-border/60">
        <CardHeader>
          <CardTitle className="text-lg">Technology Stack</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2.5">
          {project.technologies.map((tech) => (
            <div
              key={tech}
              className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-background/60 px-3.5 py-2 text-sm font-medium"
            >
              <TechLogo name={tech} className="text-lg" />
              <span>{tech}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Architecture Breakdown (only rendered for non-null layers) */}
      {(project.architecture ||
        project.frontend ||
        project.backend ||
        project.database) && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {project.frontend && (
            <Card className="bg-card/70 backdrop-blur-xl border-border/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Layers className="size-4 text-cyan-400" />
                  Frontend
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-1.5">
                {project.frontend.map((item) => (
                  <Badge key={item} variant="secondary" className="text-xs">
                    {item}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          )}

          {project.backend && (
            <Card className="bg-card/70 backdrop-blur-xl border-border/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Server className="size-4 text-purple-400" />
                  Backend
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-1.5">
                {project.backend.map((item) => (
                  <Badge key={item} variant="secondary" className="text-xs">
                    {item}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          )}

          {project.database && (
            <Card className="bg-card/70 backdrop-blur-xl border-border/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Database className="size-4 text-emerald-400" />
                  Database
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-1.5">
                {project.database.map((item) => (
                  <Badge key={item} variant="secondary" className="text-xs">
                    {item}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          )}
        </section>
      )}

      {project.architecture && (
        <Card className="bg-card/70 backdrop-blur-xl border-border/60">
          <CardHeader>
            <CardTitle className="text-lg">Architecture Overview</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground leading-relaxed">
            {project.architecture}
          </CardContent>
        </Card>
      )}

      {/* Key Features */}
      {project.features.length > 0 && (
        <Card className="bg-card/70 backdrop-blur-xl border-border/60">
          <CardHeader>
            <CardTitle className="text-lg">Key Features</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2.5 text-sm text-foreground/90"
              >
                <CheckCircle2 className="size-4 text-cyan-400 shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Challenges & Solutions (only rendered if non-null) */}
      {(project.challenges || project.solutions) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.challenges && (
            <Card className="bg-card/70 backdrop-blur-xl border-border/60">
              <CardHeader>
                <CardTitle className="text-lg">Challenges</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                {project.challenges}
              </CardContent>
            </Card>
          )}
          {project.solutions && (
            <Card className="bg-card/70 backdrop-blur-xl border-border/60">
              <CardHeader>
                <CardTitle className="text-lg">Solutions</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                {project.solutions}
              </CardContent>
            </Card>
          )}
        </section>
      )}

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold tracking-tight">
            Related Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item, idx) => (
              <AnimatedProjectCard
                key={item.id}
                project={item}
                index={idx}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
