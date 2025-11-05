export default function About() {
  return (
    <div className="space-y-6" data-id="about-lead">
      <h2 className="text-2xl md:text-3xl text-[#f2e9dd] tracking-tight">
        About
      </h2>
      <p className="text-[#c0b6a8] max-w-2xl leading-relaxed">
        Hello, I am Van. I enjoy designing simple things that do difficult jobs.
        I built this site as a cinematic, code-reveal space — so you can see both
        the surface and the machinery. If you are hiring for someone who learns
        fast, ships carefully, and cares about how it feels, I would love to talk.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div className="border border-[#1f1c19] rounded-xl px-4 py-3">
          <p className="text-[#c0b6a8]/70 text-xs uppercase tracking-wide mb-1">
            Base
          </p>
          <p className="text-[#f2e9dd]">UK</p>
        </div>
        <div className="border border-[#1f1c19] rounded-xl px-4 py-3">
          <p className="text-[#c0b6a8]/70 text-xs uppercase tracking-wide mb-1">
            Interests
          </p>
          <p className="text-[#f2e9dd]">Engineering, watches, photography</p>
        </div>
        <div className="border border-[#1f1c19] rounded-xl px-4 py-3">
          <p className="text-[#c0b6a8]/70 text-xs uppercase tracking-wide mb-1">
            Approach
          </p>
          <p className="text-[#f2e9dd]">Systems first, aesthetics close</p>
        </div>
        <div className="border border-[#1f1c19] rounded-xl px-4 py-3">
          <p className="text-[#c0b6a8]/70 text-xs uppercase tracking-wide mb-1">
            Currently
          </p>
          <p className="text-[#f2e9dd]">Learning by building</p>
        </div>
      </div>
    </div>
  );
}
