const interests = [
  "precision watches",
  "35mm / Fujifilm aesthetic",
  "engineering + UX",
  "photography",
  "fitness"
];

export default function Interests() {
  return (
    <div className="space-y-6" data-id="interests-chip">
      <h2 className="text-2xl md:text-3xl text-[#f2e9dd] tracking-tight">
        Interests
      </h2>
      <p className="text-[#c0b6a8] max-w-2xl">
        What informs my taste: mechanical things, analogue textures, good light,
        and teams that care.
      </p>
      <div className="flex flex-wrap gap-3">
        {interests.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-2 rounded-full border border-[#1f1c19] bg-[#151311]/40 px-4 py-2 text-xs uppercase tracking-wide text-[#f2e9dd]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
