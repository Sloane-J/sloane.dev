"use client";

import { ArrowUpRight } from "lucide-react";
import { memo, useCallback, useEffect, useState } from "react";
import ScreenshotReel from "./ScreenshotReel";

// --- Data ---
interface Project {
  id: string;
  title: string;
  description: string;
  metric: string;
  metricContext: string;
  url?: string; // external (https://...) or internal (/case-studies/acadex). Leave out if not ready.
  image: { mobile: string; desktop: string };
  screenshots?: string[]; // add more paths anytime, the reel loop adapts automatically
}

const projects: Project[] = [
  {
    id: "acadex",
    title: "Acadex",
    description:
      "An academic resource platform where HTU students upload, browse, and download notes and past questions.",
    metric: "500+",
    metricContext: "Students actively using the platform each semester",
    url: "https://acadex-beta.vercel.app/",
    image: {
      mobile: "/project/acadex-landing-page-mobile.webp",
      desktop: "/project/acadex-landing-page-desktop.webp",
    },
    screenshots: [
      "/project/acadex-screenshot-1.webp",
      "/project/generic-placeholder.webp",
    ],
  },
  {
    id: "mabecare",
    title: "MabEcare Foundation",
    description:
      "A donation platform for a maternal and child welfare NGO, with automated payments and real-time tracking.",
    metric: "$2,000",
    metricContext: "Accepting donations and reaching families since launch",
    url: "https://mabecare-foundation.vercel.app/",
    image: {
      mobile: "/project/mabecare-hero-page-mobile.webp",
      desktop: "/project/mabecare-hero-page-desktop.webp",
    },
    screenshots: [
      "/project/mabecare-screenshot-1.webp",
      "/project/generic-placeholder.webp",
    ],
  },
  {
    id: "affiliate-nexus",
    title: "Affiliate Nexus",
    description:
      "A coaching and e-learning platform for mentorship and courses in affiliate marketing and digital skills.",
    metric: "Live",
    metricContext: "Supporting ongoing coaching cohorts and course access",
    url: "https://affiliate-nexus.vercel.app/",
    image: {
      mobile: "/project/affiliate-nexus-mobile.webp",
      desktop: "/project/affiliate-nexus-desktop.webp",
    },
    screenshots: [
      "/project/affiliate-nexus-screenshot-1.webp",
      "/project/generic-placeholder.webp",
    ],
  },
  {
    id: "jaaziel",
    title: "Jaaziel Trading",
    description:
      "A unified e-commerce and POS platform with integrated payments and role-based access for staff.",
    metric: "In progress",
    metricContext: "Building toward launch, workflow testing phase",
    url: "https://jaazieltrading.vercel.app",
    image: {
      mobile: "/project/jaaziel-landing-page-mobile.webp",
      desktop: "/project/jaaziel-landing-page-desktop.webp",
    },
    screenshots: [
      "/project/jaaziel-screenshot-1.webp",
      "/project/generic-placeholder.webp",
    ],
  },
];

// --- Animation settings ---
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const DURATION = 500; // ms, opening
const CLOSE_FACTOR = 0.8; // closing is slightly quicker so handoffs feel fluid
const REDUCED_DURATION = 350; // ms, used when the OS requests reduced motion
const IMAGE_ZOOM = 1.04; // very subtle

const BADGE_TEXT = "VIEW CASE STUDY · VIEW CASE STUDY · ";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

// --- Crop selection overlay (designer selection frame) ---
const CropHandles = ({
  active,
  duration,
}: {
  active: boolean;
  duration: number;
}) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-30"
    style={{
      opacity: active ? 1 : 0,
      transition: `opacity ${duration * 0.8}ms ${EASE}`,
    }}
  >
    {/* Selection border */}
    <div className="absolute inset-0 border border-neutral-950" />

    {/* Corner handles */}
    <span className="absolute -top-1 -left-1 h-2 w-2 border border-neutral-900 bg-white" />
    <span className="absolute -top-1 -right-1 h-2 w-2 border border-neutral-900 bg-white" />
    <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-neutral-900 bg-white" />
    <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-neutral-900 bg-white" />

    {/* Edge handles */}
    <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 border border-neutral-900 bg-white" />
    <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 border border-neutral-900 bg-white" />
    <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 border border-neutral-900 bg-white" />
    <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 border border-neutral-900 bg-white" />
  </div>
);

// --- Circular "view case study" badge ---
const CircleBadge = ({
  id,
  active,
  duration,
  reduced,
}: {
  id: string;
  active: boolean;
  duration: number;
  reduced: boolean;
}) => {
  const pathId = `badge-path-${id}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
    >
      <div
        className="relative h-[150px] w-[150px] sm:h-[170px] sm:w-[170px]"
        style={{
          opacity: active ? 1 : 0,
          transform: active ? "scale(1)" : "scale(0.6)",
          transition: `opacity ${duration * 0.6}ms ${EASE}, transform ${duration * 0.8}ms ${EASE}`,
          transitionDelay: active ? `${duration * 0.25}ms` : "0ms",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 h-full w-full"
          style={{
            animation: reduced ? "none" : "projects-spin 14s linear infinite",
            animationPlayState: active ? "running" : "paused",
          }}
        >
          <defs>
            <path
              id={pathId}
              d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
            />
          </defs>
          <text
            fill="white"
            className="font-body"
            style={{ fontSize: 16, fontWeight: 700, letterSpacing: "0.04em" }}
          >
            <textPath
              href={`#${pathId}`}
              textLength="500"
              lengthAdjust="spacing"
            >
              {BADGE_TEXT}
            </textPath>
          </text>
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[rgb(var(--accent))] text-[rgb(var(--accent-foreground))] sm:h-14 sm:w-14">
            <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
        </div>
      </div>
    </div>
  );
};

// --- Card ---
interface ProjectCardProps {
  project: Project;
  active: boolean;
  onActivate: (id: string | null) => void;
}

const ProjectCard = memo(({ project, active, onActivate }: ProjectCardProps) => {
  const reduced = usePrefersReducedMotion();
  const openDuration = reduced ? REDUCED_DURATION : DURATION;
  const duration = active ? openDuration : openDuration * CLOSE_FACTOR;

  const hasLink = Boolean(project.url);
  const isExternal = hasLink && /^https?:\/\//.test(project.url!);
  const hasScreenshots = (project.screenshots?.length ?? 0) > 0;

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") onActivate(project.id);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!hasLink) {
      e.preventDefault();
      return;
    }
    // Touch: first tap activates the card, second tap follows the link
    if (window.matchMedia("(hover: none)").matches && !active) {
      e.preventDefault();
      onActivate(project.id);
    }
  };

  return (
    <a
      href={hasLink ? project.url : undefined}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={hasLink ? `View case study: ${project.title}` : project.title}
      onPointerEnter={handlePointerEnter}
      onClick={handleClick}
      onFocus={() => onActivate(project.id)}
      onBlur={() => onActivate(null)}
      className="relative block h-full w-full max-w-[548px]"
      style={{
        zIndex: active ? 20 : 1,
        transform: active ? "scale(1.03)" : "scale(1)",
        transition: `transform ${duration}ms ${EASE}`,
        willChange: "transform",
      }}
    >
      {/* Card: no border */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xs bg-inherit">
        {/* Image wrapper: 532x361 on desktop (548px card minus 8px inset each side),
            same 629:427 proportions as before. Holds the clipped image AND the
            selection frame, so the frame hugs the image only. */}
        <div className="relative m-2 aspect-[629/427] shrink-0">
          {/* Clipped layer: image, shade and badge */}
          <div className="absolute inset-0 overflow-hidden bg-[rgb(var(--border))]">
            <img
              src={project.image.desktop}
              srcSet={`${project.image.mobile} 960w, ${project.image.desktop} 1560w`}
              sizes="(max-width: 639px) 100vw, 532px"
              width={629}
              height={427}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover object-top"
              style={{
                transform: active ? `scale(${IMAGE_ZOOM})` : "scale(1)",
                transformOrigin: "50% 50%",
                filter: active && hasScreenshots ? "blur(6px)" : "blur(0px)",
                transition: `transform ${duration}ms ${EASE}, filter ${duration}ms ${EASE}`,
                willChange: "transform, filter",
              }}
            />

            {/* Light shade so the circular text stays readable */}
            {hasLink && (
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: "rgba(0,0,0,0.4)",
                  opacity: active ? 1 : 0,
                  transition: `opacity ${duration}ms ${EASE}`,
                  willChange: "opacity",
                }}
              />
            )}

            {/* Screenshot reel: slides up in the middle, over the blurred image */}
            {hasScreenshots && (
              <ScreenshotReel active={active} images={project.screenshots!} />
            )}

            {/* Circular "view case study" text, only for cards with a link */}
            {hasLink && (
              <CircleBadge
                id={project.id}
                active={active}
                duration={duration}
                reduced={reduced}
              />
            )}
          </div>

          {/* Selection frame: sibling of the clipped layer so handles aren't cut off */}
          <CropHandles active={active} duration={duration} />
        </div>

        {/* Text: name, then description (left) and metric (right) */}
        <div className="flex flex-1 flex-col gap-3 px-4 pb-5 pt-1 text-[rgb(var(--foreground))] sm:px-5">
          <h3 className="font-heading text-xl font-semibold sm:text-2xl">
            {project.title}
          </h3>
        
          <div className="mt-auto flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <p className="font-body flex-1 text-semibold leading-relaxed text-[rgb(var(--muted))]">
              {project.description}
            </p>
        
            <div className="flex shrink-0 flex-col gap-1 sm:w-[34%] sm:text-right">
              <span className="font-heading text-xl font-semibold leading-none sm:text-3xl">
                {project.metric}
              </span>
              <span className="font-body flex-1 text-semibold leading-relaxed text-[rgb(var(--muted))]">
                {project.metricContext}
              </span>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
});

ProjectCard.displayName = "ProjectCard";

// --- Section ---
function Projects() {
  // Single source of truth: only one card is active at a time
  const [activeId, setActiveId] = useState<string | null>(null);
  const handleActivate = useCallback((id: string | null) => setActiveId(id), []);

  return (
    <section
      id="work"
      className="relative  px-6 py-20 sm:py-28 lg:px-10"
    >
      <style>{`@keyframes projects-spin { to { transform: rotate(360deg); } }`}</style>

      <div className="mx-auto w-full max-w-[1128px]">
        <h2 className="font-heading mb-10 text-2xl font-semibold text-[rgb(var(--foreground))] sm:mb-14 sm:text-3xl lg:text-4xl">
          Selected Works
        </h2>

        {/* Reset only when the mouse leaves the whole grid */}
        <div
          className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 sm:gap-8"
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setActiveId(null);
          }}
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              active={activeId === project.id}
              onActivate={handleActivate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Projects);