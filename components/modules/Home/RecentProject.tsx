import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "../../ui/button";

const RecentProject = () => {
  return (
    <section
      id="projects"
      className="relative pt-20 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-card/60 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-cyan-400">
          <Sparkles className="size-4" />
          <span>Featured Work</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight">
          Featured{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <p className="text-base sm:text-lg lg:text-[19px] text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          A collection of my full-stack applications across Next.js, TypeScript,
          Node.js, Express.js, Prisma, and PostgreSQL.
        </p>

        <div className="pt-2">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full text-base px-6 gap-2"
          >
            <Link href="/projects">
              <span>Explore All Projects</span>
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RecentProject;
