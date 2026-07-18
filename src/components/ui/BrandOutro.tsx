"use client";

import { useEffect, useRef, useState } from "react";
import ColorBends from "./ColorBends";
import TextPressure from "./TextPressure";
import CursorTooltip from "./CursorTooltip";

export default function BrandOutro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative w-full h-[32vh] lg:h-[38vh] overflow-hidden bg-[#080807] cursor-none"
    >
      {isInView && (
        <ColorBends
          colors={["#FF5733", "#B45309", "#0D0D0C"]}
          rotation={90}
          speed={0.15}
          scale={1.4}
          frequency={0.9}
          warpStrength={0.9}
          mouseInfluence={0.8}
          noise={0.08}
          parallax={0.4}
          iterations={2}
          intensity={1.1}
          bandWidth={5}
          transparent={false}
        />
      )}

      <div className="absolute inset-0 flex items-center justify-center px-6">
        <TextPressure
          text="Sloane Dev."
          fontFamily="Roboto Flex"
          width
          weight
          italic={false}
          alpha={false}
          flex
          stroke={false}
          textColor="rgba(255,255,255,0.9)"
          minFontSize={56}
        />
      </div>

      <CursorTooltip containerRef={sectionRef} visible={isHovering} label="Disruption" />
    </div>
  );
}