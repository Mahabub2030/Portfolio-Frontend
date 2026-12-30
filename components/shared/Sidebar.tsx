"use client";

import {
  ExternalLink,
  FilePlus2,
  Files,
  FolderKanban,
  FolderPlus,
  LayoutDashboard,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "../../assets/logo.png";
import LogoutButton from "../modules/auth/LogOutButton";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "../ui/sidebar";

const navGroups = [
  {
    title: "Workspace",
    items: [
      {
        title: "Overview",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Content Studio",
    items: [
      {
        title: "Create Blog",
        url: "/dashboard/create-blog",
        icon: FilePlus2,
      },
      {
        title: "Manage Blogs",
        url: "/dashboard/manage-blog",
        icon: Files,
      },
      {
        title: "Create Project",
        url: "/dashboard/create-project",
        icon: FolderPlus,
      },
      {
        title: "Manage Projects",
        url: "/dashboard/manage-project",
        icon: FolderKanban,
      },
    ],
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar {...props} className="border-r border-sidebar-border/70">
      <SidebarHeader className="border-b border-sidebar-border/60 px-4 py-3">
        <Link href="/" className="flex items-center justify-between gap-2 group">
          <div>
            <p className="text-sm font-semibold tracking-tight text-sidebar-foreground">
              Mahabub ALam
            </p>
            <p className="text-xs text-muted-foreground">Portfolio Studio</p>
          </div>
          <Image
            src={logo}
            alt="Logo"
            className="w-16 h-auto object-contain dark:invert dark:brightness-90"
          />
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        {navGroups.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-2 mb-1">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.url === "/dashboard"
                      ? pathname === "/dashboard"
                      : pathname.startsWith(item.url);

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={`transition-all duration-150 ${
                          isActive
                            ? "bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-purple-500/15 text-foreground font-medium border border-cyan-500/30"
                            : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/60"
                        }`}
                      >
                        <Link href={item.url}>
                          <Icon className="size-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild className="text-muted-foreground hover:text-foreground">
                  <Link href="/">
                    <ExternalLink className="size-4" />
                    <span>View Public Site</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-sidebar-border/60">
        <LogoutButton />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
