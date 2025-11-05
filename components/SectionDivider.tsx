"use client";

type Props = {
  src: string;
};

export default function SectionDivider({ src }: Props) {
  return (
    <div
      className="w-full h-[38vh] bg-[#0d0c0b] bg-center bg-cover"
      style={{
        backgroundImage: `url(${src})`
      }}
    >
      {/* top and bottom fade so it blends with page */}
      <div className="w-full h-full bg-gradient-to-b from-[#0d0c0b]/90 via-transparent to-[#0d0c0b]/95" />
    </div>
  );
}
