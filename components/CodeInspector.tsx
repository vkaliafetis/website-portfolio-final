"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Highlight, themes } from "prism-react-renderer";
import type { Language } from "prism-react-renderer";
import { codeMap } from "@/lib/codeMap";

const theme = themes.nightOwl;

type HoverData = {
  x: number;
  y: number;
  id: string;
};

export default function CodeInspector() {
  const [mounted, setMounted] = useState(false);
  const [hover, setHover] = useState<HoverData | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest("[data-id]") as HTMLElement | null;

      if (!el) {
        setHover(null);
        return;
      }

      const id = el.getAttribute("data-id");
      if (!id) {
        setHover(null);
        return;
      }

      setHover({
        x: e.clientX + 16,
        y: e.clientY + 16,
        id
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  if (!mounted || typeof document === "undefined") return null;

  // only show when developer mode is on
  const isDevMode = document.documentElement.dataset.codemode === "on";
  if (!isDevMode) return null;

  return createPortal(
    hover && codeMap[hover.id] ? (
      <div
        style={{
          position: "fixed",
          top: hover.y,
          left: hover.x,
          zIndex: 9999,
          maxWidth: "420px"
        }}
        className="rounded-lg border border-[#00ff66]/30 bg-black/90 text-white shadow-lg backdrop-blur-sm"
      >
        <div className="flex items-center justify-between px-3 py-2 text-xs font-mono">
          <span>{codeMap[hover.id].label}</span>
          <span className="text-[10px] text-[#00ff66]/70 uppercase tracking-wide">
            snippet
          </span>
        </div>
        <div className="max-h-72 overflow-auto text-xs">
          <Highlight
            theme={theme}
            code={codeMap[hover.id].code}
            // default to tsx if missing
            language={(codeMap[hover.id].language || "tsx") as Language}
          >
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre className={`${className} text-xs p-3`} style={style}>
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line, key: i })}>
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token, key })} />
                    ))}
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </div>
      </div>
    ) : null,
    document.body
  );
}
