"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "interests", label: "Interests" },
  { id: "contact", label: "Contact" }
];

export default function Header() {
  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 70, damping: 18 }}
      className="fixed top-0 left-0 right-0 z-40 bg-[#0b0a09]/65 backdrop-blur-md border-b border-[#1f1c19]"
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between py-3 px-4">
        <div className="text-xs tracking-[0.3em] uppercase text-[#f2e9dd]/50">
          Vangelis (Van) Kaliafetis
        </div>
        <div className="flex gap-8 text-xs uppercase tracking-wide text-[#f2e9dd]/80">
          {nav.map((item) => (
            <Link key={item.id} href={`#${item.id}`} className="group relative">
              {item.label}
              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[#d97b1a] transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
