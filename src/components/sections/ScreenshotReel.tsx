"use client";

import { memo, useEffect, useState } from "react";

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const HOLD_MS = 2200; // how long each screenshot stays fully visible
const TRANSITION_MS = 500; // slide in/out duration

interface ScreenshotReelProps {
  active: boolean;
  images: string[]; // add more paths later, the loop adapts automatically
}

const ScreenshotReel = ({ active, images }: ScreenshotReelProps) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  // Reset to the first screenshot and hide whenever the card stops being active,
  // so re-hovering always starts the sequence fresh.
  useEffect(() => {
    if (!active) {
      setVisible(false);
      setIndex(0);
      return;
    }

    // Slight delay so the slide-up only starts once the blur has begun
    const showTimer = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(showTimer);
  }, [active]);

  // Auto-cycle between images while active: hold, slide out, swap, slide in, repeat
  useEffect(() => {
    if (!active || images.length < 2) return;

    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % images.length);
        setVisible(true);
      }, TRANSITION_MS);
    }, HOLD_MS + TRANSITION_MS);

    return () => clearInterval(cycle);
  }, [active, images.length]);

  if (images.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-6 sm:p-8"
    >
      <div className="relative h-full w-full max-w-[82%] overflow-hidden rounded-sm shadow-xl">
        <img
          src={images[index]}
          alt=""
          className="h-full w-full object-cover"
          style={{
            transform: visible ? "translateY(0%)" : "translateY(100%)",
            opacity: visible ? 1 : 0,
            transition: `transform ${TRANSITION_MS}ms ${EASE}, opacity ${TRANSITION_MS}ms ${EASE}`,
          }}
        />
      </div>
    </div>
  );
};

export default memo(ScreenshotReel);