"use client";

import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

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
      "We start by understanding the problem, the users and the constraints, so every decision after this has a reason behind it.",
    examples: [
      "Stakeholder interviews",
      "User research",
      "Scope and roadmap",
    ],
    image: "/process/discover.webp",
  },
  {
    id: "design",
    title: "Design",
    description:
      "Ideas become wireframes and clickable prototypes that get tested early, before any production code is written.",
    examples: [
      "Wireframes",
      "Prototypes",
      "Design system",
    ],
    image: "/process/design.webp",
  },
  {
    id: "build",
    title: "Build",
    description:
      "Production-grade code, built in small, reviewable increments with regular demos so you always see real progress.",
    examples: [
      "Frontend and backend",
      "Payments and auth",
      "Testing",
    ],
    image: "/process/build.webp",
  },
  {
    id: "launch",
    title: "Launch",
    description:
      "Deployment, monitoring and handover, followed by support and iteration once real users are on the product.",
    examples: [
      "Deployment",
      "Analytics",
      "Ongoing support",
    ],
    image: "/process/launch.webp",
  },
];

// --- Helpers ---

const clamp = (n: number) => Math.max(0, Math.min(1, n));

const isDesktop = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 768px)").matches;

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
            md:w-[68%] md:flex-row
          "
        >
          {/* Left: title, description and examples */}
          <div
            className="
              flex min-w-0 flex-1 flex-col justify-between
              gap-4 p-4 sm:p-5
            "
          >
            <div className="flex items-start gap-3">
              <span
                className="
                  font-mono text-xs tracking-[0.2em]
                  text-[rgb(var(--muted))]
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3
                className="
                  font-heading text-xl font-semibold
                  text-[rgb(var(--foreground))]
                  sm:text-2xl
                "
              >
                {step.title}
              </h3>
            </div>

            <div className="flex flex-col gap-3">
              <p
                className="
                  max-w-md font-body text-sm leading-relaxed
                  text-[rgb(var(--muted))]
                "
              >
                {step.description}
              </p>

              <ul className="flex flex-wrap gap-1.5">
                {step.examples.map((ex) => (
                  <li
                    key={ex}
                    className="
                      rounded-full bg-[rgb(var(--background))]
                      px-2 py-1 font-mono text-[9px]
                      uppercase tracking-[0.08em]
                      text-[rgb(var(--foreground))]
                    "
                  >
                    {ex}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: compact image */}
          <div
            className="
              m-2 aspect-[16/9] shrink-0 overflow-hidden
              bg-[rgb(var(--border))]
              md:aspect-auto md:w-1/3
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

function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRef = useRef<SVGCircleElement>(null);

  const lengths = useRef<number[]>([]);
  const geoRef = useRef<Geometry | null>(null);

  const [geo, setGeo] = useState<Geometry | null>(null);

  // Measure the actual card positions and build the curves.
  const measure = useCallback(() => {
    const container = containerRef.current;

    if (!container || !isDesktop()) {
      geoRef.current = null;
      setGeo(null);
      return;
    }

    const cr = container.getBoundingClientRect();

    const rects = steps.map((_, i) =>
      cardRefs.current[i]?.getBoundingClientRect()
    );

    if (rects.some((r) => !r)) return;

    const paths: string[] = [];
    const centers: number[] = [];

    rects.forEach((rect, i) => {
      if (!rect) return;

      centers.push(
        (rect.top + rect.bottom) / 2 - cr.top
      );

      const next = rects[i + 1];
      if (!next) return;

      const x1 = rect.left - cr.left + rect.width / 2;
      const y1 = rect.bottom - cr.top;

      const x2 = next.left - cr.left + next.width / 2;
      const y2 = next.top - cr.top;

      const distance = (y2 - y1) * 0.6;

      paths.push(
        `M ${x1} ${y1} ` +
          `C ${x1} ${y1 + distance}, ` +
          `${x2} ${y2 - distance}, ${x2} ${y2}`
      );
    });

    const next = {
      w: cr.width,
      h: cr.height,
      paths,
      centers,
    };

    geoRef.current = next;
    setGeo(next);
  }, []);

  // Update the line directly from scroll position.
  const update = useCallback(() => {
    const container = containerRef.current;
    const g = geoRef.current;

    if (!container || !g) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const middle =
      window.innerHeight / 2 -
      container.getBoundingClientRect().top;

    let tip: { x: number; y: number } | null = null;

    g.paths.forEach((_, i) => {
      const path = pathRefs.current[i];
      const len = lengths.current[i];

      if (!path || !len) return;

      const progress = reduce
        ? 1
        : clamp(
            (middle - g.centers[i]) /
              (g.centers[i + 1] - g.centers[i])
          );

      path.style.strokeDashoffset = String(
        len * (1 - progress)
      );

      if (progress > 0 && progress < 1) {
        const point = path.getPointAtLength(len * progress);

        tip = {
          x: point.x,
          y: point.y,
        };
      }
    });

    const dot = dotRef.current;

    if (dot) {
      if (tip) {
        dot.setAttribute("cx", String(tip.x));
        dot.setAttribute("cy", String(tip.y));
        dot.style.opacity = "1";
      } else {
        dot.style.opacity = "0";
      }
    }
  }, []);

  // Initialize SVG dash lengths after geometry changes.
  useLayoutEffect(() => {
    if (!geo) return;

    geo.paths.forEach((_, i) => {
      const path = pathRefs.current[i];
      if (!path) return;

      const len = path.getTotalLength();

      lengths.current[i] = len;
      path.style.strokeDasharray = String(len);
      path.style.strokeDashoffset = String(len);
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

    if (containerRef.current) {
      ro.observe(containerRef.current);
    }

    cardRefs.current.forEach((card) => {
      if (card) ro.observe(card);
    });

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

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
        relative bg-[rgb(var(--background))]
        px-6 py-20 sm:py-28 lg:px-10
      "
    >
      <div className="mx-auto w-full max-w-[1316px]">
        <h2
          id="process-title"
          className="
            mb-10 font-heading text-2xl font-semibold
            text-[rgb(var(--foreground))]
            sm:mb-14 sm:text-3xl lg:text-4xl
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
          {/* Beeline overlay */}
          {geo && (
            <svg
              aria-hidden="true"
              width={geo.w}
              height={geo.h}
              viewBox={`0 0 ${geo.w} ${geo.h}`}
              className="
                pointer-events-none absolute left-0 top-0
                z-10 hidden md:block
              "
              fill="none"
            >
              {/* Faint track */}
              {geo.paths.map((d, i) => (
                <path
                  key={`track-${i}`}
                  d={d}
                  stroke="rgb(var(--border))"
                  strokeWidth="2"
                  strokeDasharray="4 8"
                  strokeLinecap="round"
                />
              ))}

              {/* Scroll-drawn line */}
              {geo.paths.map((d, i) => (
                <path
                  key={`line-${i}`}
                  ref={(el) => {
                    pathRefs.current[i] = el;
                  }}
                  d={d}
                  stroke="rgb(var(--foreground))"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              ))}

              {/* Moving dot */}
              <circle
                ref={dotRef}
                r="7"
                fill="rgb(var(--accent))"
                stroke="rgb(var(--foreground))"
                strokeWidth="2"
                style={{ opacity: 0 }}
              />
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

export default memo(Process);