"use client";

import { memo, useCallback, useEffect, useState } from "react";

// --- Data ---
interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
}

const services: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Custom web applications built with modern frameworks and best practices.",
    features: [
      "Responsive design implementation",
      "Frontend and backend development",
      "Database design and optimization",
    ],
    image: "/services/frontend-service-desktop.webp",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "User-centered design solutions that enhance user experience.",
    features: [
      "User research and analysis",
      "Wireframing and prototyping",
      "Design system creation",
    ],
    image: "/services/website-redesign-desktop.webp",
  },
  {
    id: "technical-consulting",
    title: "Technical Consulting",
    description:
      "Expert guidance on technology strategy and implementation.",
    features: [
      "Technology stack assessment",
      "Architecture planning",
      "Security audit",
    ],
    image: "/services/product-enginerring-desktop.webp",
  },
  {
    id: "mobile-development",
    title: "Mobile Development",
    description:
      "Cross-platform mobile apps built for performance and polish.",
    features: [
      "Cross-platform architecture",
      "Offline-first data handling",
      "App store deployment",
    ],
    image: "",
  },
];

// --- Animation settings ---
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const DURATION = 500; // ms, opening
const CLOSE_FACTOR = 0.8; // closing is slightly quicker so handoffs feel fluid
const REDUCED_DURATION = 350; // ms, used when the OS requests reduced motion

// Resting crop box (8px inset, bottom edge at 62.245% - 8px)
const CLIP_REST = "inset(8px 8px calc(37.755% + 8px) 8px)";
const CLIP_ACTIVE = "inset(0px 0px 0px 0px)";

// Scaling the square resting image from the top covers the full card height
const IMG_SCALE_ACTIVE = 1.75;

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

// --- Crop selection overlay ---
const CropHandles = ({
  active,
  duration,
}: {
  active: boolean;
  duration: number;
}) => (
  <div
    className="pointer-events-none absolute inset-0 z-30"
    style={{
      opacity: active ? 1 : 0,
      transition: `opacity ${duration * 0.8}ms ${EASE}`,
    }}
  >
    {/* Selection border */}
    <div className="absolute inset-0 border border-neutral-950" />

    {/* Corner handles */}
    <span className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-neutral-900" />
    <span className="absolute -top-1 -right-1 w-2 h-2 bg-white border border-neutral-900" />
    <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border border-neutral-900" />
    <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-neutral-900" />

    {/* Edge handles */}
    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border border-neutral-900" />
    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border border-neutral-900" />
    <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-white border border-neutral-900" />
    <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-white border border-neutral-900" />
  </div>
);

// --- Card ---
interface ServiceCardProps {
  service: Service;
  active: boolean;
  onActivate: (id: string | null) => void;
}

const ServiceCard = memo(({ service, active, onActivate }: ServiceCardProps) => {
  const reduced = usePrefersReducedMotion();
  const openDuration = reduced ? REDUCED_DURATION : DURATION;
  // The transition uses whichever duration matches the state it is moving INTO
  const duration = active ? openDuration : openDuration * CLOSE_FACTOR;

  // Mouse: switch the active card on enter (no close on leave; the grid handles that).
  // Touch: tap toggles.
  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") onActivate(service.id);
  };
  const handleClick = () => {
    if (window.matchMedia("(hover: none)").matches) {
      onActivate(active ? null : service.id);
    }
  };

  const textStyle = {
    transition: `color ${duration * 0.7}ms ${EASE}`,
    transitionDelay: active ? `${duration * 0.15}ms` : "0ms",
  };

  return (
    <div
      className="relative w-full max-w-[305px] aspect-[305/490]"
      onPointerEnter={handlePointerEnter}
      onClick={handleClick}
    >
      {/* Card */}
      <div className="relative flex flex-col w-full h-full rounded-xs overflow-hidden bg-white border ">
        {/* Image placeholder maintains the original layout */}
        <div className="relative w-full aspect-square shrink-0" />

        {/* Full-card layer, revealed by an animated clip-path */}
        {service.image && (
          <div
            className="absolute inset-0 z-10 overflow-hidden"
            style={{
              backgroundColor: "#ececec",
              clipPath: active ? CLIP_ACTIVE : CLIP_REST,
              transition: `clip-path ${duration}ms ${EASE}`,
              willChange: "clip-path",
            }}
          >
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
              className="absolute object-cover"
              style={{
                top: 8,
                left: 8,
                width: "calc(100% - 16px)",
                aspectRatio: "1 / 1",
                transformOrigin: "50% 0%",
                transform: active
                  ? `translateY(-8px) scale(${IMG_SCALE_ACTIVE})`
                  : "translateY(0px) scale(1)",
                transition: `transform ${duration}ms ${EASE}`,
                willChange: "transform",
              }}
            />

            {/* Shade: own layer, fades in */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(rgba(0,0,0,0) 35%, rgba(0,0,0,0.72) 100%)",
                opacity: active ? 1 : 0,
                transition: `opacity ${duration}ms ${EASE}`,
                willChange: "opacity",
              }}
            />
          </div>
        )}

        {/* Text content stays above the expanding image */}
        <div
          className={`relative z-20 flex flex-col gap-2 p-4 sm:p-5 mt-0 ${
            active ? "text-white" : "text-black"
          }`}
          style={textStyle}
        >
          <h3 className="font-heading font-semibold text-lg sm:text-xl">
            {service.title}
          </h3>

          <p
            className={`font-body text-sm leading-relaxed ${
              active ? "text-white/85" : "text-black/60"
            }`}
            style={textStyle}
          >
            {service.description}
          </p>

          <ul className="mt-2 flex flex-col gap-1">
            {service.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className={`font-body text-xs ${
                  active ? "text-white/75" : "text-black/50"
                }`}
                style={textStyle}
              >
                · {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Original editor selection frame */}
      <CropHandles active={active} duration={duration} />
    </div>
  );
});

ServiceCard.displayName = "ServiceCard";

// --- Section ---
function Services() {
  // Single source of truth: only one card is open at a time
  const [activeId, setActiveId] = useState<string | null>(null);
  const handleActivate = useCallback((id: string | null) => setActiveId(id), []);

  return (
    <section
      id="services"
      className="relative bg-[rgb(250,250,249)] py-20 sm:py-28 px-6 lg:px-10"
    >
      <div className="max-w-[1316px] mx-auto w-full">
        <h2 className="font-heading font-semibold text-2xl sm:text-3xl lg:text-4xl text-black mb-10 sm:mb-14">
          What I Do
        </h2>

        {/* Reset only when the mouse leaves the whole grid, so crossing
            the gap between cards hands off instead of close-then-open */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-items-center gap-6 sm:gap-8"
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setActiveId(null);
          }}
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              active={activeId === service.id}
              onActivate={handleActivate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Services);