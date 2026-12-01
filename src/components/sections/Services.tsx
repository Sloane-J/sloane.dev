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
    id: "Product Engineering",
    title: "Product Engineering",
    description:
      "End-to-end applications connecting polished frontends to robust backends, databases, and APIs.",
    features: [
      "Desktop Apps",
      "SaaS Applications",
      "API Driven Applications",
    ],
    image: "/services/website-redesign-desktop.webp",
  },
  {
    id: "Terminal and Internal Tools",
    title: "Terminal and Internal Tools",
    description:
      "Custom CLIs, scripts, and internal dashboards that help teams manage data, automate tasks, and run operations without relying on third-party software.",
    features: [
      "Custom CLI tools",
      "Internal dashboards",
      "Workflow automation",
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
    image: "/services/mobile-app.webp",
  },
];

// --- Animation settings ---
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const DURATION = 500; // ms, opening
const CLOSE_FACTOR = 0.8; // closing is slightly quicker so handoffs feel fluid
const REDUCED_DURATION = 350; // ms, used when the OS requests reduced motion

// Resting crop box (8px inset). The card is now 305/440 (was 305/490), so the
// image box bottom edge is at 305/440 = 69.318% of the height -> 100% - 69.318% + ... :
// image height = 305px, so the remaining bottom inset is (440 - 305) / 440 = 30.682%.
const CLIP_REST = "inset(8px 8px calc(30.682% + 8px) 8px)";
const CLIP_ACTIVE = "inset(0px 0px 0px 0px)";

// Scaling the square resting image from the top covers the full card height
// (440 / 289 is about 1.52, so 1.55 gives a small safety margin)
const IMG_SCALE_ACTIVE = 1.55;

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
      className="relative w-full max-w-[305px] aspect-[305/440]"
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
          className={`relative z-20 flex flex-col gap-2 p-4 sm:p-5 mt-auto ${
            active ? "text-white" : "text-black"
          }`}
          style={textStyle}
        >
          <h3 className="font-heading font-semibold text-lg sm:text-xl">
            {service.title}
          </h3>

          <p
            className={`font-body text-md font-semibold leading-relaxed ${
              active ? "text-white/85" : "text-black/60"
            }`}
            style={textStyle}
          >
            {service.description}
          </p>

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
      className="relative pt-4 pb-20 sm:pt-6 sm:pb-28 gutter"
    >
      <div className="max-w-[1316px] mx-auto w-full">
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl lg:text-4xl text-black">
            What I can help you with
          </h2>
          <p className="font-body text-base sm:text-lg font-semibold leading-relaxed text-black/65 mt-3 sm:mt-4">
            From clean architecture and intuitive interfaces to reliable production code, I build software that scales with your product.
          </p>
        </div>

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