"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Intro({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  const [showEnter, setShowEnter] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(() => setShowEnter(true), 400);
          return 100;
        }
        return p + 3;
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9 }}
      >
        {/* percentage */}
        <div className="mb-4 text-sm tracking-[0.25em] text-white/80">
          {progress.toString().padStart(3, "0")}%
        </div>

        {/* loading bar */}
        <div className="w-[240px] h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut", duration: 0.15 }}
          />
        </div>

        {/* click to enter */}
        {showEnter && (
          <motion.button
            onClick={onFinish}
            className="mt-10 text-xs uppercase tracking-[0.35em] text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            click to enter
          </motion.button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
