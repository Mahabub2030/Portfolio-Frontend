"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { A4CvModal } from "./A4CvModal";

type Step = "welcome" | "cv" | "done";

export default function WelcomeIntro() {
  const [step, setStep] = useState<Step>("welcome");

  const finish = () => {
    try {
      sessionStorage.setItem("intro-seen", "yes");
    } catch {}
    setStep("done");
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem("intro-seen")) {
        setStep("done");
        return;
      }
    } catch {}

    const timer = setTimeout(
      () => setStep((s) => (s === "welcome" ? "cv" : s)),
      2500,
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {step === "welcome" && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-background px-6 text-center"
            exit={{ opacity: 0 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
            >
              Welcome to my home 👋
            </motion.h2>
            <button
              type="button"
              onClick={finish}
              className="text-sm text-muted-foreground underline cursor-pointer"
            >
              Skip
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <A4CvModal
        open={step === "cv"}
        onOpenChange={(open) => {
          if (!open) finish();
        }}
      />
    </>
  );
}
