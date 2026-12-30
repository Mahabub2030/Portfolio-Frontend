const Footer = () => {
  return (
    <footer className="border-t border-border/60 py-8 text-center bg-background/70 backdrop-blur-xl">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm sm:text-base text-muted-foreground">
        <span>
          Copyright © {new Date().getFullYear()} Mahabub Alam. All rights
          reserved.
        </span>
        <span className="text-xs sm:text-sm">
          Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion
        </span>
      </div>
    </footer>
  );
};

export default Footer;
