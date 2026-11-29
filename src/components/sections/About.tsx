"use client";

import {
  animate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  motion,
  type AnimationPlaybackControls,
} from "framer-motion";
import { memo, useCallback, useRef, useState } from "react";
import CursorToolTip from "../ui/CursorToolTip";

const skills = [
  "Full-Stack Development",
  "UI/UX Design",
  "React & Next.js",
  "Astro & TypeScript",
  "Database Architecture",
  "Design Systems",
];

const PORTRAIT_URL =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80";

const JAGGED_BOTTOM = `polygon(
  0% 0%, 100% 0%, 100% calc(100% - 10px),
  96.875% 100%, 93.75% calc(100% - 10px),
  90.625% 100%, 87.5% calc(100% - 10px),
  84.375% 100%, 81.25% calc(100% - 10px),
  78.125% 100%, 75% calc(100% - 10px),
  71.875% 100%, 68.75% calc(100% - 10px),
  65.625% 100%, 62.5% calc(100% - 10px),
  59.375% 100%, 56.25% calc(100% - 10px),
  53.125% 100%, 50% calc(100% - 10px),
  46.875% 100%, 43.75% calc(100% - 10px),
  40.625% 100%, 37.5% calc(100% - 10px),
  34.375% 100%, 31.25% calc(100% - 10px),
  28.125% 100%, 25% calc(100% - 10px),
  21.875% 100%, 18.75% calc(100% - 10px),
  15.625% 100%, 12.5% calc(100% - 10px),
  9.375% 100%, 6.25% calc(100% - 10px),
  3.125% 100%, 0% calc(100% - 10px)
)`;

const MIN_SCALE = 0.5;

const SPRING = {
  type: "spring",
  stiffness: 240,
  damping: 9,
  mass: 1,
} as const;

type Dir = {
  x: -1 | 0 | 1;
  y: -1 | 0 | 1;
  cursor: string;
};

const HANDLES: Dir[] = [
  { x: -1, y: -1, cursor: "nwse-resize" },
  { x: 0, y: -1, cursor: "ns-resize" },
  { x: 1, y: -1, cursor: "nesw-resize" },
  { x: 1, y: 0, cursor: "ew-resize" },
  { x: 1, y: 1, cursor: "nwse-resize" },
  { x: 0, y: 1, cursor: "ns-resize" },
  { x: -1, y: 1, cursor: "nesw-resize" },
  { x: -1, y: 0, cursor: "ew-resize" },
];

const clamp = (n: number) => Math.max(MIN_SCALE, Math.min(1, n));

const ResizablePhoto = () => {
  const reduced = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);

  const sx = useMotionValue(1);
  const sy = useMotionValue(1);
  const ox = useMotionValue(0.5);
  const oy = useMotionValue(0.5);

  const frameLeft = useTransform(
    [ox, sx],
    ([o, s]: number[]) => `${o * (1 - s) * 100}%`
  );

  const frameTop = useTransform(
    [oy, sy],
    ([o, s]: number[]) => `${o * (1 - s) * 100}%`
  );

  const frameWidth = useTransform(sx, (s) => `${s * 100}%`);
  const frameHeight = useTransform(sy, (s) => `${s * 100}%`);

  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  const drag = useRef<{
    dir: Dir;
    startX: number;
    startY: number;
    w: number;
    h: number;
  } | null>(null);

  const anims = useRef<AnimationPlaybackControls[]>([]);

  const stopAnims = () => {
    anims.current.forEach((a) => a.stop());
    anims.current = [];
  };

  const onDown = useCallback(
    (e: React.PointerEvent, dir: Dir) => {
      const box = boxRef.current;
      if (!box) return;

      e.preventDefault();
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      stopAnims();

      ox.set(dir.x === -1 ? 1 : dir.x === 1 ? 0 : 0.5);
      oy.set(dir.y === -1 ? 1 : dir.y === 1 ? 0 : 0.5);

      drag.current = {
        dir,
        startX: e.clientX,
        startY: e.clientY,
        w: box.offsetWidth,
        h: box.offsetHeight,
      };

      setDragging(true);
    },
    [ox, oy]
  );

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      const d = drag.current;
      if (!d) return;

      if (d.dir.x !== 0) {
        const dx = e.clientX - d.startX;
        sx.set(clamp((d.w + dx * d.dir.x) / d.w));
      }

      if (d.dir.y !== 0) {
        const dy = e.clientY - d.startY;
        sy.set(clamp((d.h + dy * d.dir.y) / d.h));
      }
    },
    [sx, sy]
  );

  const onUp = useCallback(() => {
    if (!drag.current) return;

    drag.current = null;
    setDragging(false);

    const transition = reduced
      ? { duration: 0.2, ease: "easeOut" as const }
      : SPRING;

    anims.current = [
      animate(sx, 1, transition),
      animate(sy, 1, transition),
    ];

    anims.current[0].then(() => {
      if (!drag.current) {
        ox.set(0.5);
        oy.set(0.5);
      }
    });
  }, [reduced, sx, sy, ox, oy]);

  const frameVisible = hovered || dragging;

  return (
    <div
      className={`relative ${dragging ? "select-none" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
    >
      {/* Fixed-size image box */}
      <div
        ref={boxRef}
        data-crop-cursor
        className="relative aspect-[4/5] w-full overflow-hidden bg-[rgb(var(--border))]"
      >
        <motion.img
          src={PORTRAIT_URL}
          alt="Samuel Dorkey — Freelance Software Developer"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover grayscale transition-[filter] duration-500 ease-out group-hover:grayscale-0"
          style={{
            scaleX: sx,
            scaleY: sy,
            originX: ox,
            originY: oy,
          }}
        />

        <CursorToolTip
          containerRef={boxRef}
          visible={hovered}
          label="crop me"
        />
      </div>

      {/* Selection frame */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute z-10 transition-opacity duration-300 [@media(hover:none)]:!opacity-100"
        style={{
          left: frameLeft,
          top: frameTop,
          width: frameWidth,
          height: frameHeight,
          opacity: frameVisible ? 1 : 0,
        }}
      >
        <div className="absolute inset-0 border border-neutral-950" />

        {HANDLES.map((h) => (
          <span
            key={`${h.x}${h.y}`}
            onPointerDown={(e) => onDown(e, h)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="pointer-events-auto absolute h-2 w-2 border border-neutral-950 bg-white"
            style={{
              left: `${(h.x + 1) * 50}%`,
              top: `${(h.y + 1) * 50}%`,
              transform: "translate(-50%, -50%)",
              cursor: h.cursor,
              touchAction: "none",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

function AboutMe() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-svh items-center bg-[rgb(var(--background))] gutter py-16"
    >
      <div className="mx-auto grid w-full max-w-[1316px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: tilted photo card */}
        <div className="group flex justify-center lg:col-span-5">
          <div className="w-full max-w-[340px] -rotate-3 drop-shadow-md transition-all duration-500 ease-out group-hover:rotate-0 group-hover:drop-shadow-lg lg:max-w-[380px]">
            <div
              className="bg-white p-3 pb-9 sm:p-3.5 sm:pb-10"
              style={{ clipPath: JAGGED_BOTTOM }}
            >
              <ResizablePhoto />

              <div className="pt-4 sm:pt-5">
                <p className="font-heading text-lg font-semibold leading-tight text-[rgb(var(--foreground)) sm:text-xl">
                  Samuel Dorkey
                </p>

                <p className="mt-1 font-body text-xs text-[rgb(var(--muted))] sm:text-sm">
                  Freelance Software Developer
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial content & Contact pill */}
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            (ABOUT ME)
          </span>

          <h2
            id="about-heading"
            className="font-heading text-2xl font-semibold leading-snug text-[rgb(var(--foreground)] sm:text-3xl lg:text-4xl"
          >
            I believe good software feels obvious. My job is to do the hard
            engineering so your users don&apos;t have to.
          </h2>

          <p className="font-body max-w-2xl text-base leading-relaxed text-[rgb(var(--muted)] sm:text-lg">
            I build fast, thoughtful web applications and interfaces from the
            ground up. I work best with teams and founders who care about craft,
            ship steadily, and value clean architecture that scales without
            unnecessary complexity.
          </p>

          <div className="mt-1 flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[rgb(var(--border))] bg-white/80 px-3.5 py-1.5 font-body text-xs font-medium text-[rgb(var(--foreground))]/80 sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[rgb(var(--foreground))] px-6 py-3 font-body text-sm font-medium text-[rgb(var(--background))] transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:opacity-90"
          >
            <span>Get in touch</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default memo(AboutMe);