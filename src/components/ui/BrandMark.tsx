"use client";

export default function BrandMark() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none px-4">
      <h2
        className="font-body font-extrabold text-[20vw] lg:text-[15vw] leading-[0.85] tracking-tight text-center whitespace-nowrap"
        style={{
          color: "rgba(255, 255, 255, 0.14)",
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          backdropFilter: "blur(18px) saturate(160%)",
          WebkitBackdropFilter: "blur(18px) saturate(160%)",
          WebkitTextStroke: "1px rgba(255, 255, 255, 0.25)",
        }}
      >
        Sloane Dev.
      </h2>
    </div>
  );
}