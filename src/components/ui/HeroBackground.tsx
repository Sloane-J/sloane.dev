"use client";

import ColorBends from "./ColorBends";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <ColorBends
        colors={["#FF5733", "#0D0D0C", "#fdfbf9"]}
        rotation={103}
        speed={0.32}
        scale={0.7}
        frequency={1.1}
        warpStrength={1}
        mouseInfluence={1}
        parallax={0.5}
        iterations={1}
        intensity={0.9}
        bandWidth={8.5}
        transparent={false}
      />
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />
    </div>
  );
}