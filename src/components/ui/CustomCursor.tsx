import { useEffect, useRef } from "react";

// Lower = more lag, higher = snappier. 0.25-0.35 gives a very tiny delay.
const FOLLOW = 0.3;

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    // Target = real mouse position, current = where the dot is drawn
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;
    let lastTime = 0;
    let visible = false;

    const render = () => {
      dot.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    };

    const tick = (time: number) => {
      // Frame-rate independent easing (same feel on 60Hz and 144Hz screens)
      const dt = lastTime ? Math.min(time - lastTime, 50) : 16.67;
      lastTime = time;
      const t = 1 - Math.pow(1 - FOLLOW, dt / 16.67);

      currentX += (targetX - currentX) * t;
      currentY += (targetY - currentY) * t;

      // Close enough: snap to the tip and stop the loop while idle
      if (
        Math.abs(targetX - currentX) < 0.1 &&
        Math.abs(targetY - currentY) < 0.1
      ) {
        currentX = targetX;
        currentY = targetY;
        render();
        rafId = null;
        lastTime = 0;
        return;
      }

      render();
      rafId = requestAnimationFrame(tick);
    };

    const move = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      // First movement: jump straight to the pointer and reveal the dot
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        render();
        dot.style.opacity = "1";
      }

      if (rafId === null) rafId = requestAnimationFrame(tick);
    };

    const onLeaveWindow = () => {
      dot.style.opacity = "0";
      visible = false;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [role='button']")) {
        dot.classList.add("is-hovering");
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [role='button']")) {
        dot.classList.remove("is-hovering");
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} />
  );
}