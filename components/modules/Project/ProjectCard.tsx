"use client";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";
import { AiOutlineArrowRight } from "react-icons/ai";
import Image from "next/image";
import Link from "next/link";
import { IProject } from "../../../types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { AnimatedShinyText } from "../../ui/animated-shiny-text";
import { Button } from "../../ui/button";
import { BorderBeam } from "../../ui/border-beam";
import { TechLogo } from "../../shared/TechLogo";

const ProjectCard = ({ project }: { project: IProject }) => {
  return (
    <Card className="relative h-full bg-card/70 backdrop-blur-md border-border/60 hover:border-purple-500/40 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image Section */}
      <CardHeader className="p-0">
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={project?.thumbnail || "/placeholder.svg"}
            alt={project?.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </CardHeader>

      {/* Content */}
      <CardContent className="p-5 flex-1">
        <CardTitle className="text-xl md:text-2xl text-card-foreground font-semibold mb-2">
          {project?.title}
        </CardTitle>
        <CardDescription className="text-muted-foreground mb-4 line-clamp-3">
          {project.description}
        </CardDescription>

        <div className="mt-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technology
              .flatMap((tag) => tag.split(","))
              .map((tech) => tech.trim())
              .filter(Boolean)
              .map((tech, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/50 px-3 py-1 text-xs text-foreground/90"
                >
                  <TechLogo name={tech} className="text-sm" />
                  <AnimatedShinyText>{tech}</AnimatedShinyText>
                </div>
              ))}
          </div>
        </div>

        {project.features?.length > 0 && (
          <ul className="mt-4 space-y-1 text-xs text-muted-foreground list-disc list-inside">
            {project.features.slice(0, 2).map((feat, idx) => (
              <li key={idx} className="truncate">
                {feat}
              </li>
            ))}
          </ul>
        )}
      </CardContent>

      {/* Footer */}
      <CardFooter className="p-5 pt-0 flex flex-wrap gap-3">
        {project?.liveUrl && (
          <Button asChild size="sm" className="gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4" />
              Live
            </a>
          </Button>
        )}
        {project?.frontendRepoUrl && (
          <Button
            asChild
            size="sm"
            variant="outline"
            className="gap-2 border-border/70"
          >
            <a
              href={project?.frontendRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="h-4 w-4" />
              Github
            </a>
          </Button>
        )}

        <Link className="cursor-pointer" href={`/project/${project.slug}`}>
          <span className="relative inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-foreground bg-background/70 rounded-lg transition-colors duration-300 overflow-hidden border border-border/70 hover:border-cyan-500/50">
            <AiOutlineArrowRight className="h-4 w-4" />
            Details
            <BorderBeam
              size={40}
              initialOffset={20}
              className="from-transparent via-cyan-400 to-transparent"
              transition={{
                type: "spring",
                stiffness: 60,
                damping: 20,
              }}
            />
          </span>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
