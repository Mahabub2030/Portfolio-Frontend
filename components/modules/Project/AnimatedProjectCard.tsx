"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink, Layers, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import type { PortfolioProject } from "../../../types/portfolio";
import { TechLogo } from "../../shared/TechLogo";
import { Badge } from "../../ui/badge";
import { BorderBeam } from "../../ui/border-beam";
import { Button } from "../../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";

export function AnimatedProjectCard({
  project,
  index = 0,
}: {
  project: PortfolioProject;
  index?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="h-full"
    >
      <Card className="group relative h-full rounded-3xl bg-card/70 backdrop-blur-xl border-border/60 hover:border-cyan-500/50 shadow-sm hover:shadow-[0_0_36px_-10px_rgba(34,211,238,0.3)] transition-all duration-300 overflow-hidden flex flex-col">
        {/* Visual Header */}
        <CardHeader className="p-0">
          {project.image ? (
            <div className="relative h-60 w-full overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-cyan-500/15 via-blue-500/15 to-purple-500/20 border-b border-border/50 p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant="secondary"
                  className="bg-background/70 backdrop-blur-md text-[11px]"
                >
                  {project.category}
                </Badge>
                <div className="flex items-center gap-1.5">
                  {project.featured && (
                    <Badge
                      variant="outline"
                      className="border-amber-500/50 bg-amber-500/10 text-amber-500 dark:text-amber-300 text-[10px] gap-1"
                    >
                      <Sparkles className="size-2.5" />
                      Featured
                    </Badge>
                  )}
                  <Badge
                    variant="outline"
                    className="border-cyan-500/40 bg-background/60 text-[10px]"
                  >
                    {project.developmentStatus}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Layers className="size-4 text-cyan-400" />
                <span>{project.projectType}</span>
              </div>
            </div>
          )}
        </CardHeader>

        {/* Body */}
        <CardContent className="p-6 flex-1 space-y-4">
          <div>
            <CardTitle className="text-[22px] lg:text-2xl font-bold tracking-tight group-hover:text-cyan-400 transition-colors">
              {project.title}
            </CardTitle>
            <CardDescription className="text-base lg:text-[17px] text-muted-foreground mt-2.5 leading-relaxed">
              {project.shortDescription}
            </CardDescription>
          </div>

          {/* Technologies with Authentic Logos */}
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/60 px-2.5 py-1 text-xs text-foreground/90"
                >
                  <TechLogo name={tech} className="text-sm" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          {project.features.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Key Features
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-muted-foreground">
                {project.features.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex items-center gap-1.5 truncate">
                    <span className="size-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span className="truncate">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>

        {/* Footer Actions */}
        <CardFooter className="p-5 pt-0 flex flex-wrap gap-2.5">
          {project.liveUrl && (
            <Button asChild size="sm" className="gap-1.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="size-3.5" />
                <span>Live Demo</span>
              </a>
            </Button>
          )}

          {project.apiUrl && (
            <Button asChild size="sm" variant="outline" className="gap-1.5 border-cyan-500/40">
              <a
                href={project.apiUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="size-3.5 text-cyan-400" />
                <span>API</span>
              </a>
            </Button>
          )}

          {project.githubUrl && (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="gap-1.5 border-border/70"
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="size-3.5" />
                <span>GitHub</span>
              </a>
            </Button>
          )}

          <Button
            asChild
            size="sm"
            variant="secondary"
            className="gap-1.5 ml-auto"
          >
            <Link href={`/projects/${project.slug}`}>
              <span>Details</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </CardFooter>

        {project.featured && (
          <BorderBeam
            size={110}
            duration={10}
            className="from-transparent via-cyan-400 to-purple-500"
          />
        )}
      </Card>
    </motion.div>
  );
}
