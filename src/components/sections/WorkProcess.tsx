"use client";

import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

// useLayoutEffect warns during SSR (Astro pre-renders this component on
// the server before it hydrates on the client). Falling back to
// useEffect on the server avoids the warning with no visible difference,
// since the server render never actually runs the effect body anyway.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// --- Data ---

interface Step {
  id: string;
  title: string;
  description: string;
  examples: string[];
  image: string;
}

const steps: Step[] = [
  {
    id: "discover",
    title: "Discover",
    description:
      "The problem, the users, and the constraints get mapped out first, so every choice after this makes sense.",
    examples: [
      "Stakeholder conversations",
      "Research",
      "Plan and timeline",
    ],
    image: "/process/product_discovery.avif",
  },
  {
    id: "design",
    title: "Plan and Design",
    description:
      "How everything will work and fit together gets mapped out, from the database to the screens, before any code is written.",
    examples: ["Structure and layout", "Tech stack decisions", "Consistent look and feel"],
    image: "/process/product-design.avif",
  },
  {
    id: "build",
    title: "Build",
    description:
      "Code gets written in small pieces, with regular progress updates instead of one big reveal at the end.",
    examples: ["Frontend and backend", "Payments and logins", "Testing"],
    image: "/process/development.avif",
  },
  {
    id: "launch",
    title: "Launch",
    description:
      "Everything goes live and gets monitored closely, with a walkthrough of how it works. Support continues once real people are using it.",
    examples: ["Going live", "Tracking usage", "Ongoing support"],
    image: "/process/launch.avif",
  },
];

// --- Helpers ---

const clamp = (n: number) => Math.max(0, Math.min(1, n));

const isDesktop = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 768px)").matches;

// Beeline shape: one big "loop-the-loop" (prolate trochoid) per line.
// LOOP_R = forward advance per radian, LOOP_D = how far the loop swings out.
// LOOP_D must be larger than LOOP_R, otherwise no loop forms.
const LOOP_R = 20;
const LOOP_D = 50;
const LINE_WIDTH = 2.5;
const DASH = "4 8";

/**
 * Builds a flight path from (x1, y1) to (x2, y2): a smooth S-curve with
 * one big loop in the middle where the line swirls into itself and back out.
 * Returns a dense polyline so the loop and arrow direction are exact.
 */
function buildBeePath(x1: number, y1: number, x2: number, y2: number) {
  const pull = (y2 - y1) * 0.6;

  const bezier = (t: number) => {
    const u = 1 - t;
    return {
      x: u * u * u * x1 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x2,
      y:
        u * u * u * y1 +
        3 * u * u * t * (y1 + pull) +
        3 * u * t * t * (y2 - pull) +
        t * t * t * y2,
    };
  };

  // Sample the base curve and record cumulative length
  const N = 240;
  const pts: { x: number; y: number }[] = [];
  const cum: number[] = [0];
  for (let i = 0; i <= N; i++) {
    const p = bezier(i / N);
    pts.push(p);
    if (i > 0) {
      cum.push(cum[i - 1] + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y));
    }
  }
  const L = cum[N];

  let idx = 0;
  const at = (s: number) => {
    const c = Math.max(0, Math.min(L, s));
    while (idx < N - 1 && cum[idx + 1] < c) idx++;
    while (idx > 0 && cum[idx] > c) idx--;
    const a = pts[idx];
    const b = pts[idx + 1];
    const seg = cum[idx + 1] - cum[idx] || 1;
    const f = (c - cum[idx]) / seg;
    const tx = b.x - a.x;
    const ty = b.y - a.y;
    const tl = Math.hypot(tx, ty) || 1;
    return { x: a.x + tx * f, y: a.y + ty * f, tx: tx / tl, ty: ty / tl };
  };

  // One loop, centered on the path. Skipped if the gap is too short to fit it.
  const span = 2 * Math.PI * LOOP_R;
  const loopStart = L > span + 60 ? L / 2 - span / 2 : null;

  let d = "";
  const step = 2;
  for (let s = 0; s <= L + 0.001; s += step) {
    const pos = at(s);
    let x = pos.x;
    let y = pos.y;

    if (loopStart !== null && s >= loopStart && s <= loopStart + span) {
      const theta = Math.PI + (s - loopStart) / LOOP_R;
      const fwd = -LOOP_D * Math.sin(theta);
      const lat = -LOOP_D * (1 + Math.cos(theta));
      // Normal = tangent rotated 90 degrees
      x += pos.tx * fwd + -pos.ty * lat;
      y += pos.ty * fwd + pos.tx * lat;
    }

    d += `${s === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }

  return d.trim();
}

interface Geometry {
  w: number;
  h: number;
  paths: string[];
  centers: number[];
}

// --- Card ---

const StepCard = memo(
  ({
    step,
    index,
    cardRef,
  }: {
    step: Step;
    index: number;
    cardRef: (el: HTMLDivElement | null) => void;
  }) => {
    const alignRight = index % 2 === 1;

    return (
      <div
        className={`flex w-full ${
          alignRight ? "md:justify-end" : "md:justify-start"
        }`}
      >
        <div
          ref={cardRef}
          className="
            flex w-full flex-col-reverse overflow-hidden
            rounded-xs bg-white
            md:h-[232px] md:w-[522px] md:max-w-full md:flex-row
          "
        >
          {/* Left: text area, 25% longer than the image (290px vs 232px) */}
          <div
            className="
              flex min-w-0 flex-1 flex-col justify-between
              gap-4 p-4 sm:p-5
            "
          >
            <span
              className="
                font-body text-xs tracking-[0.2em] uppercase
                text-[rgb(var(--muted))]
              "
            >
              {String(index + 1).padStart(2, "0")} / {step.title}
            </span>

            <div className="flex flex-col gap-2">
              <h3
                className="
                  font-body text-base font-semibold
                  text-[rgb(var(--foreground))]
                  sm:text-lg
                "
              >
                {step.description}
              </h3>
            </div>
          </div>

          {/* Right: square image, as tall as the card */}
          <div
            className="
              aspect-square w-full shrink-0 overflow-hidden
              bg-[rgb(var(--border))]
              md:h-full md:w-auto md:aspect-square
            "
          >
            <img
              src={step.image}
              alt={`${step.title} stage`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    );
  },
);

StepCard.displayName = "StepCard";

// --- Section ---

function WorkProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const maskRefs = useRef<(SVGPathElement | null)[]>([]);
  const arrowRefs = useRef<(SVGGElement | null)[]>([]);

  const lengths = useRef<number[]>([]);
  const geoRef = useRef<Geometry | null>(null);

  const [geo, setGeo] = useState<Geometry | null>(null);

  // Measure the actual card positions and build one beeline per gap.
  const measure = useCallback(() => {
    const container = containerRef.current;

    if (!container || !isDesktop()) {
      geoRef.current = null;
      setGeo(null);
      return;
    }

    const cr = container.getBoundingClientRect();
    const rects = steps.map((_, i) =>
      cardRefs.current[i]?.getBoundingClientRect(),
    );

    if (rects.some((r) => !r)) return;

    const paths: string[] = [];
    const centers: number[] = [];

    rects.forEach((rect, i) => {
      if (!rect) return;

      centers.push((rect.top + rect.bottom) / 2 - cr.top);

      const next = rects[i + 1];
      if (!next) return;

      const x1 = rect.left - cr.left + rect.width / 2;
      const y1 = rect.bottom - cr.top;
      const x2 = next.left - cr.left + next.width / 2;
      const y2 = next.top - cr.top;

      paths.push(buildBeePath(x1, y1, x2, y2));
    });

    const next = { w: cr.width, h: cr.height, paths, centers };
    geoRef.current = next;
    setGeo(next);
  }, []);

  // Reveal each beeline as the middle of the screen travels between cards.
  // The reveal is a mask, so the dashes light up one by one as the line reaches them.
  const update = useCallback(() => {
    const container = containerRef.current;
    const g = geoRef.current;

    if (!container || !g) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const middle =
      window.innerHeight / 2 - container.getBoundingClientRect().top;

    g.paths.forEach((_, i) => {
      const mask = maskRefs.current[i];
      const arrow = arrowRefs.current[i];
      const len = lengths.current[i];

      if (!mask || !len) return;

      const progress = reduce
        ? 1
        : clamp((middle - g.centers[i]) / (g.centers[i + 1] - g.centers[i]));

      mask.style.strokeDashoffset = String(len * (1 - progress));

      if (!arrow) return;

      if (progress <= 0) {
        arrow.style.opacity = "0";
        return;
      }

      // Arrow rides the tip, pointing along the direction of travel
      const at = len * progress;
      const a = mask.getPointAtLength(Math.max(0, at - 2));
      const b = mask.getPointAtLength(Math.min(len, at + 2));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      const tip = mask.getPointAtLength(at);

      arrow.setAttribute(
        "transform",
        `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)}) rotate(${angle.toFixed(1)})`,
      );
      arrow.style.opacity = "1";
    });
  }, []);

  // Measure the reveal paths after geometry changes.
  useIsomorphicLayoutEffect(() => {
    if (!geo) return;

    geo.paths.forEach((_, i) => {
      const mask = maskRefs.current[i];
      if (!mask) return;

      const len = mask.getTotalLength();
      lengths.current[i] = len;
      mask.style.strokeDasharray = String(len);
      mask.style.strokeDashoffset = String(len);
    });

    update();
  }, [geo, update]);

  // Observe actual card sizes and update on scroll.
  useEffect(() => {
    measure();

    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(measure);

    if (containerRef.current) ro.observe(containerRef.current);
    cardRefs.current.forEach((card) => {
      if (card) ro.observe(card);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();

      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, [measure, update]);

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="
        relative 
        gutter py-20 sm:py-28
      "
    >
      <div className="mx-auto w-full max-w-[1316px]">
        <h2
          id="process-title"
          className="
            mb-10 font-body text-xs font-semibold
            tracking-[0.2em] uppercase
            text-[rgb(var(--foreground))]
            sm:mb-14
          "
        >
          My Process
        </h2>

        <div
          ref={containerRef}
          className="
            relative flex flex-col gap-8
            md:gap-[clamp(48px,calc(50svh-180px),40svh)]
          "
        >
          {/* Beelines (desktop only) */}
          {geo && (
            <svg
              aria-hidden="true"
              width={geo.w}
              height={geo.h}
              viewBox={`0 0 ${geo.w} ${geo.h}`}
              className="
                pointer-events-none absolute left-0 top-0
                z-10 hidden overflow-visible md:block
              "
              fill="none"
            >
              <defs>
                {geo.paths.map((d, i) => (
                  <mask
                    key={`mask-${i}`}
                    id={`process-bee-mask-${i}`}
                    maskUnits="userSpaceOnUse"
                    x={0}
                    y={0}
                    width={geo.w}
                    height={geo.h}
                  >
                    <path
                      ref={(el) => {
                        maskRefs.current[i] = el;
                      }}
                      d={d}
                      stroke="white"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </mask>
                ))}
              </defs>

              {geo.paths.map((d, i) => (
                <g key={`bee-${i}`}>
                  {/* Grey dashed beeline (always visible) */}
                  <path
                    d={d}
                    stroke="rgb(var(--border))"
                    strokeWidth={LINE_WIDTH}
                    strokeDasharray={DASH}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Black copy of the same dashes, revealed by the mask */}
                  <g mask={`url(#process-bee-mask-${i})`}>
                    <path
                      d={d}
                      stroke="rgb(var(--foreground))"
                      strokeWidth={LINE_WIDTH}
                      strokeDasharray={DASH}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Arrow tip: rides the end of the lit line */}
                  <g
                    ref={(el) => {
                      arrowRefs.current[i] = el;
                    }}
                    style={{ opacity: 0 }}
                  >
                    <path
                      d="M -10 -6 L 0 0 L -10 6"
                      stroke="rgb(var(--foreground))"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              ))}
            </svg>
          )}

          {steps.map((step, i) => (
            <StepCard
              key={step.id}
              step={step}
              index={i}
              cardRef={(el) => {
                cardRefs.current[i] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(WorkProcess);