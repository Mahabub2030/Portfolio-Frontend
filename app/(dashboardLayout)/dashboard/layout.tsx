import { AmbientBackground } from "../../../components/shared/AmbientBackground";
import { DashboardHeader } from "../../../components/shared/DashboardHeader";
import { AppSidebar } from "../../../components/shared/Sidebar";
import {
  SidebarInset,
  SidebarProvider,
} from "../../../components/ui/sidebar";
import { Toaster } from "../../../components/ui/sonner";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen bg-background/75 text-foreground">
      <AmbientBackground variant="subtle" />
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="bg-transparent">
          <DashboardHeader />
          <main className="flex flex-1 flex-col">
            {children}
            <Toaster richColors />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
};

export default DashboardLayout;
