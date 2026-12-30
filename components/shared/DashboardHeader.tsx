"use client";

import { FilePlus2, FolderPlus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { SidebarTrigger } from "../ui/sidebar";
import { ThemeToggle } from "./ThemeToggle";

const labelMap: Record<string, string> = {
  dashboard: "Overview",
  "create-blog": "Create Blog",
  "manage-blog": "Manage Blogs",
  "create-project": "Create Project",
  "manage-project": "Manage Projects",
};

export function DashboardHeader() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border/60 bg-background/75 backdrop-blur-xl px-4 md:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-5 hidden sm:block" />
        <Breadcrumb className="hidden sm:block">
          <BreadcrumbList>
            {segments.map((segment, index) => {
              const href = "/" + segments.slice(0, index + 1).join("/");
              const isLast = index === segments.length - 1;
              const label =
                labelMap[segment] ||
                decodeURIComponent(segment).replace(/-/g, " ");

              return (
                <Fragment key={href}>
                  {index > 0 && <BreadcrumbSeparator />}
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage className="capitalize font-medium">
                        {label}
                      </BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link href={href} className="capitalize">
                          {label}
                        </Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex items-center gap-2">
        <Button asChild size="sm" variant="outline" className="hidden md:inline-flex gap-1.5">
          <Link href="/dashboard/create-blog">
            <FilePlus2 className="size-3.5 text-cyan-500" />
            <span>New Blog</span>
          </Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="hidden md:inline-flex gap-1.5">
          <Link href="/dashboard/create-project">
            <FolderPlus className="size-3.5 text-purple-500" />
            <span>New Project</span>
          </Link>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
