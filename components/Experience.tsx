const items = [
  {
    title: "Technical coordination",
    desc: "Translating abstract requirements into clear steps and shipped outcomes.",
    period: "Ongoing"
  },
  {
    title: "Engineering projects",
    desc: "Quality, delivery, and communication across teams.",
    period: "Past roles"
  },
  {
    title: "Creative systems",
    desc: "Bringing engineering discipline into web and product builds.",
    period: "Current focus"
  }
];

export default function Experience() {
  return (
    <div className="space-y-6" data-id="experience-card">
      <h2 className="text-2xl md:text-3xl text-[#f2e9dd] tracking-tight">
        Experience
      </h2>
      <p className="text-[#c0b6a8] max-w-2xl">
        Not a list of employers — a list of ways of working. I am comfortable in
        technical spaces, in front of people, and at the handoff between idea and
        execution.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="rounded-xl border border-[#1f1c19] bg-[#151311]/40 p-5"
          >
            <p className="text-xs uppercase tracking-wide text-[#c0b6a8]/80">
              {item.period}
            </p>
            <h3 className="mt-3 text-lg text-[#f2e9dd]">{item.title}</h3>
            <p className="mt-2 text-sm text-[#c0b6a8] leading-relaxed">
              {item.desc}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
