type CodeSnippet = {
  label: string;
  code: string;
  language?: string;
};

export const codeMap: Record<string, CodeSnippet> = {
  "hero-section": {
    label: "Hero.tsx",
    language: "tsx",
    code: `
<section className="section pt-24" id="hero">
  {/* cinematic hero */}
</section>`.trim()
  },
  "hero-title": {
    label: "Hero title",
    language: "tsx",
    code: `
<motion.h1
  className="text-4xl md:text-6xl leading-tight text-[#f2e9dd]"
>
  Vangelis (Van) Kaliafetis
</motion.h1>`.trim()
  },
  "about-lead": {
    label: "About.tsx",
    language: "tsx",
    code: `
<p className="text-[#c0b6a8] max-w-2xl leading-relaxed">
  Hello, I am Van. I enjoy designing simple things that do difficult jobs.
</p>`.trim()
  },
  "experience-card": {
    label: "Experience.tsx",
    language: "tsx",
    code: `
<article className="rounded-xl border border-[#1f1c19] bg-[#151311]/40 p-5">
  {/* experience item */}
</article>`.trim()
  },
  "interests-chip": {
    label: "Interests.tsx",
    language: "tsx",
    code: `
<span className="inline-flex rounded-full border px-4 py-2 text-xs uppercase">
  precision watches
</span>`.trim()
  },
  "contact-form": {
    label: "Contact.tsx",
    language: "tsx",
    code: `
<form className="space-y-4 max-w-lg">
  {/* name, email, message */}
</form>`.trim()
  },
  "footer": {
    label: "Footer.tsx",
    language: "tsx",
    code: `
<footer className="py-10 text-center text-xs text-[#c0b6a8]">
  crafted on 35mm logic
</footer>`.trim()
  }
};
