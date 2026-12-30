import { AmbientBackground } from "../../components/shared/AmbientBackground";
import Footer from "../../components/shared/Footer";
import { PortfolioAssistant } from "../../components/shared/PortfolioAssistant";
import { ScrollUtilities } from "../../components/shared/ScrollUtilities";
import Navbar from "../../components/shared/navbar/Navbar";
import { Toaster } from "../../components/ui/sonner";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen flex flex-col bg-background/70 text-foreground">
      <AmbientBackground />
      <ScrollUtilities />
      <Toaster richColors />
      <Navbar />
      <main className="grow">{children}</main>
      <Footer />
      <PortfolioAssistant />
    </div>
  );
};

export default CommonLayout;
