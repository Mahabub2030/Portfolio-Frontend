"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Eye,
  Loader2,
  Mail,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { toast } from "sonner";
import { downloadA4CvPdf } from "../../../lib/cv/generateCvPdf";
import { getProfileData, getSocialLinks } from "../../../lib/data/portfolio";
import { A4CvModal } from "../../shared/A4CvModal";
import { Badge } from "../../ui/badge";
import { BorderBeam } from "../../ui/border-beam";
import { Button } from "../../ui/button";
import OrbitSkillsCircle from "./OrbitSkillsCircle";

export default function BannerSection() {
  const reduce = useReducedMotion();
  const profile = getProfileData();
  const socialLinks = getSocialLinks();
  const [cvOpen, setCvOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      await downloadA4CvPdf();
      toast.success("Downloaded Mahabub-Alam-CV.pdf (A4)");
    } catch {
      toast.error("Failed to generate PDF.");
    } finally {
      setDownloading(false);
    }
  };

  const githubUrl =
    socialLinks.find((s) => s.icon === "github")?.url ||
    "https://github.com/Mahabub2030";
  const linkedinUrl =
    socialLinks.find((s) => s.icon === "linkedin")?.url ||
    "https://www.linkedin.com/in/mahabub-fullstack-developer/";

  const typingSequence = profile.rotatingTitles.flatMap((title) => [
    title,
    1500,
  ]);

  return (
    <section
      id="home"
      className="relative flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-14 pb-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Column — Developer Introduction & CTAs */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-card/70 backdrop-blur-md px-4 py-1.5 text-sm font-medium shadow-[0_0_24px_-6px_rgba(34,211,238,0.35)]">
            <Sparkles className="size-4 text-cyan-400" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold">
              {profile.badge}
            </span>
          </div>

          <div className="space-y-4">
            <p className="text-lg sm:text-xl font-medium text-muted-foreground">
              <span className="sr-only">Hi, this is Mahabub</span>
              <motion.span
                aria-hidden="true"
                initial={reduce ? false : "hidden"}
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.06 } },
                }}
              >
                {Array.from("Hi, this is Mahabub").map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0 },
                      visible: { opacity: 1 },
                    }}
                    className={
                      i >= 13 ? "text-foreground font-semibold" : undefined
                    }
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>{" "}
              <motion.span
                aria-hidden="true"
                className="inline-block origin-bottom-right"
                animate={reduce ? undefined : { rotate: [0, 18, -8, 18, 0] }}
                transition={{ duration: 1.2, delay: 1.2 }}
              >
                👋
              </motion.span>
            </p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[68px] font-extrabold tracking-tight leading-[1.06]"
            >
              <span className="text-foreground">Mahabub </span>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient-x drop-shadow-[0_0_22px_rgba(56,189,248,0.3)]">
                Al@m
              </span>
            </motion.h1>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="text-2xl sm:text-3xl xl:text-[30px] font-semibold text-foreground/90 min-h-[2.6rem]"
            >
              <TypeAnimation
                sequence={typingSequence}
                wrapper="span"
                speed={40}
                repeat={Infinity}
              />
            </motion.div>
          </div>

          <p className="text-base sm:text-lg lg:text-[19px] text-muted-foreground max-w-2xl leading-relaxed">
            {profile.introduction}
          </p>

          {/* Specializations */}
          <div className="flex flex-wrap gap-2">
            {profile.specializations.map((spec) => (
              <Badge
                key={spec}
                variant="secondary"
                className="bg-card/70 border border-border/60 text-foreground/85 px-3 py-1 text-xs font-medium backdrop-blur-sm"
              >
                {spec}
              </Badge>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Button
              asChild
              size="lg"
              className="rounded-2xl h-12 px-6 text-base lg:text-[17px] font-semibold bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white hover:opacity-95 shadow-lg shadow-cyan-500/20 gap-2"
            >
              <Link href="/#projects">
                <span>View Projects</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() => setCvOpen(true)}
              className="rounded-2xl h-12 px-6 text-base lg:text-[17px] font-semibold border-cyan-500/40 bg-card/75 backdrop-blur-md hover:border-cyan-400 gap-2"
            >
              <Eye className="size-4 text-cyan-400" />
              <span>View CV</span>
            </Button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="relative inline-flex items-center gap-2 h-12 px-6 text-base lg:text-[17px] font-semibold rounded-2xl border border-border/70 bg-card/80 backdrop-blur-md hover:border-purple-500/50 transition-colors overflow-hidden cursor-pointer disabled:opacity-60"
            >
              {downloading ? (
                <Loader2 className="size-4 animate-spin text-purple-400" />
              ) : (
                <Download className="size-4 text-purple-400" />
              )}
              <span>Download CV</span>
              <BorderBeam
                size={45}
                initialOffset={20}
                className="from-transparent via-cyan-400 to-transparent"
              />
            </button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-2xl h-12 px-6 text-base lg:text-[17px] font-semibold border-border/70 bg-card/60 backdrop-blur-md gap-2"
            >
              <Link href="/#contact">
                <Mail className="size-4" />
                <span>Contact Me</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-10 rounded-xl border border-border/50 bg-card/40 backdrop-blur-md"
            >
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <FaGithub className="size-5" />
              </a>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-10 rounded-xl border border-border/50 bg-card/40 backdrop-blur-md"
            >
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="size-5 text-[#0A66C2]" />
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Right Column — Orbiting Skills Logo Circle (Previous Style) */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <OrbitSkillsCircle />
        </motion.div>
      </div>

      <A4CvModal open={cvOpen} onOpenChange={setCvOpen} />
    </section>
  );
}
