import {
  CalendarDays,
  Eye,
  FilePlus2,
  Files,
  FolderKanban,
  FolderPlus,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import profile from "../../../assets/mahabub.png";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { AiInsightsCard } from "../../../components/modules/Dashboard/AiInsightsCard";
import { getAllBlogs } from "../../../services/blogServices";
import { getAllProjects } from "../../../services/projectServices";
import { getMe } from "../../../services/userServices";
import { IBlog, IProject } from "../../../types";

export const metadata: Metadata = {
  title: "Mahabub - Dashboard | Portfolio Studio",
  description:
    "Manage portfolio projects, blogs, and insights from Mahabub's dashboard.",
};

const DashboardHomePage = async () => {
  const [meRes, blogsRes, projectsRes] = await Promise.all([
    getMe(),
    getAllBlogs(),
    getAllProjects(),
  ]);

  const adminData = meRes?.data || null;
  const blogs: IBlog[] = blogsRes?.data ?? [];
  const projects: IProject[] = projectsRes?.data ?? [];

  const totalViews = blogs.reduce((sum, b) => sum + (b.views || 0), 0);
  const publishedBlogs = blogs.filter((b) => b.status === "PUBLISHED").length;

  const stats = [
    {
      label: "Total Projects",
      value: projects.length,
      icon: FolderKanban,
      accent: "text-cyan-500",
    },
    {
      label: "Total Blogs",
      value: blogs.length,
      icon: Files,
      accent: "text-purple-500",
    },
    {
      label: "Published Blogs",
      value: publishedBlogs,
      icon: Sparkles,
      accent: "text-blue-500",
    },
    {
      label: "Total Blog Views",
      value: totalViews.toLocaleString(),
      icon: Eye,
      accent: "text-emerald-500",
    },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Welcome back{adminData?.name ? `, ${adminData.name}` : ""}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor verified portfolio metrics and manage your content.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm" className="gap-1.5">
            <Link href="/dashboard/create-blog">
              <FilePlus2 className="size-4" />
              <span>Create Blog</span>
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="gap-1.5">
            <Link href="/dashboard/create-project">
              <FolderPlus className="size-4" />
              <span>Create Project</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Verified KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              className="bg-card/70 backdrop-blur-md border-border/60 shadow-sm hover:border-cyan-500/40 transition-colors"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription className="text-xs font-medium uppercase tracking-wider">
                  {stat.label}
                </CardDescription>
                <Icon className={`size-4 ${stat.accent}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl md:text-3xl font-bold">
                  {stat.value}
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Verified from database
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Grid: Profile + Recent Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="bg-card/70 backdrop-blur-md border-border/60 shadow-sm">
          <CardHeader className="flex flex-col items-center gap-3 text-center">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-cyan-500/40 shadow-md">
              <Image
                src={profile}
                alt={adminData?.name || "Admin profile"}
                fill
                className="object-cover"
              />
            </div>
            <CardTitle className="text-xl font-semibold">
              {adminData?.name || "Portfolio Owner"}
            </CardTitle>
            {adminData?.isStatus && (
              <Badge
                variant="outline"
                className={
                  adminData.isStatus === "ACTIVE"
                    ? "border-emerald-500/60 text-emerald-500"
                    : "border-red-500/60 text-red-500"
                }
              >
                {adminData.isStatus}
              </Badge>
            )}
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-muted-foreground">
              <User className="w-4 h-4 shrink-0" />
              <span>{adminData?.role || "ADMIN"}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Mail className="w-4 h-4 shrink-0" />
              <span className="truncate">{adminData?.email || "—"}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <ShieldCheck
                className={`w-4 h-4 shrink-0 ${
                  adminData?.isVerified ? "text-emerald-500" : "text-amber-500"
                }`}
              />
              <span>
                {adminData?.isVerified ? "Verified Account" : "Unverified"}
              </span>
            </div>
            {adminData?.createdAt && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <CalendarDays className="w-4 h-4 shrink-0" />
                <span>
                  Joined {new Date(adminData.createdAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Blogs & Projects */}
        <Card className="lg:col-span-2 bg-card/70 backdrop-blur-md border-border/60 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Content</CardTitle>
              <CardDescription>
                Latest blogs and projects in your portfolio
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard/manage-blog">All Blogs</Link>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard/manage-project">All Projects</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Recent Blogs
              </h3>
              {blogs.length === 0 ? (
                <p className="text-sm text-muted-foreground py-3 border border-dashed border-border/70 rounded-lg text-center">
                  No blogs found yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {blogs.slice(0, 3).map((blog) => (
                    <Link
                      key={blog.id}
                      href={`/dashboard/manage-blog/${blog.slug}`}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-cyan-500/40 hover:bg-accent/30 transition-colors"
                    >
                      <span className="font-medium text-sm truncate pr-4">
                        {blog.title}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge variant="secondary" className="text-[10px]">
                          {blog.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {blog.views} views
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Recent Projects
              </h3>
              {projects.length === 0 ? (
                <p className="text-sm text-muted-foreground py-3 border border-dashed border-border/70 rounded-lg text-center">
                  No projects found yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {projects.slice(0, 3).map((project) => (
                    <Link
                      key={project.id}
                      href={`/dashboard/manage-project/${project.slug}`}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-purple-500/40 hover:bg-accent/30 transition-colors"
                    >
                      <span className="font-medium text-sm truncate pr-4">
                        {project.title}
                      </span>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {project.technology?.slice(0, 2).join(", ")}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Portfolio Insights (clearly separated from verified KPIs) */}
      <AiInsightsCard />
    </div>
  );
};

export default DashboardHomePage;
