"use client";

import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function CursorTooltip({
  containerRef,
  visible,
  label = "crop me",
}: {
  containerRef: React.RefObject<HTMLDivElement>;
  visible: boolean;
  label?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 25, stiffness: 300 });
  const springY = useSpring(y, { damping: 25, stiffness: 300 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    };

    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [containerRef, x, y]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          style={{ left: springX, top: springY }}
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          <span className="inline-block bg-white text-[#0D0D0C] font-mono text-[12px] tracking-[0.15em] px-4 py-2 rounded-2xl rounded-bl-none border border-white/10 whitespace-nowrap">
            {label}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}