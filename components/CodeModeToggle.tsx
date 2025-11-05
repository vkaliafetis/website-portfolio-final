"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CodeModeToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.codemode = on ? "on" : "off";
  }, [on]);

  return (
    <motion.button
      onClick={() => setOn((prev) => !prev)}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className={`fixed bottom-6 right-6 z-[100] px-7 py-3 rounded-xl font-mono text-xs tracking-[0.2em] uppercase border
        ${
          on
            ? "border-[#00ff66] text-[#00ff66] bg-black shadow-[0_0_25px_rgba(0,255,102,0.35)]"
            : "border-[#d97b1a] text-[#f2e9dd] bg-[#0b0a09]/60 backdrop-blur-sm"
        }`}
    >
      {on ? "Developer mode active" : "Enter developer mode"}
    </motion.button>
  );
}
