"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="section pt-24" id="hero" data-id="hero-section">
      <div className="grid gap-10 md:grid-cols-[1.1fr,0.9fr] items-center">
        <div>
          <motion.p
            className="text-xs uppercase tracking-[0.35em] text-[#c0b6a8] mb-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            data-id="hero-kicker"
          >
            crafted eye · systems & aesthetics
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl leading-tight text-[#f2e9dd]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            data-id="hero-title"
          >
            Vangelis (Van) Kaliafetis
          </motion.h1>
          <motion.p
            className="mt-6 text-base md:text-lg text-[#c0b6a8] max-w-xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            data-id="hero-subtitle"
          >
            I design quiet systems that do difficult jobs beautifully. Early in my
            coding journey, obsessed with building things that feel intentional,
            cinematic, and a little bit analogue.
          </motion.p>
        </div>
        <motion.div
          className="rounded-2xl border border-[#1f1c19] bg-gradient-to-b from-[#151311] to-[#0b0a09] p-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <p className="text-sm text-[#f2e9dd] mb-3" data-id="hero-panel-title">
            Why this site exists
          </p>
          <p className="text-xs text-[#c0b6a8] leading-relaxed" data-id="hero-panel-text">
            It is a portfolio, but also a proof-of-work space. Toggle the developer
            view to see how elements were built. Think of it as a reel for both
            aesthetics and implementation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
