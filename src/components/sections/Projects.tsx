"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// --- Data ---
// NOTE: metric / metricContext are placeholders, swap for real, verifiable
// Each image now has mobile/tablet/desktop variants, srcset picks the right one.
const projects = [
  {
    title: "Acadex",
    description:
      "An academic resource platform for HTU students to upload, browse, and download lecture notes and past questions, with filters, a forum, Paystack payments, and admin tools.",
    metric: "500+",
    metricContext: "Students actively using the platform each semester",
    caseStudyUrl: "https://acadex-beta.vercel.app/",
    images: [
      {
        mobile: "/project/acadex-landing-page-mobile.webp",
        tablet: "/project/acadex-landing-page-tablet.webp",
        desktop: "/project/acadex-landing-page-desktop.webp",
      },
    ],
  },
  {
    title: "MabEcare Foundation",
    description:
      "Brand website and donation platform for a nonprofit supporting maternal health, motherhood, and child welfare.",
    metric: "$2,000",
    metricContext: "Accepting donations and reaching families since launch",
    caseStudyUrl: "https://mabecare-foundation.vercel.app/",
    images: [
      {
        mobile: "/project/mabecare-hero-page-mobile.webp",
        tablet: "/project/mabecare-hero-page-tablet.webp",
        desktop: "/project/mabecare-hero-page-desktop.webp",
      },
    ],
  },
  {
    title: "Affiliate Nexus",
    description:
      "A platform for personalized coaching in affiliate marketing and lifestyle optimization, including training, coaching sessions, and self-paced courses.",
    metric: "Live",
    metricContext: "Supporting ongoing coaching cohorts and course access",
    caseStudyUrl: "https://affiliate-nexus.vercel.app/",
    images: [
      {
        mobile: "/project/affiliate-nexus-mobile.webp",
        tablet: "/project/affiliate-nexus-tablet.webp",
        desktop: "/project/affiliate-nexus-desktop.webp",
      },
    ],
  },
  {
    title: "Jaaziel Trading Ent.",
    description:
      "An online storefront with a pos and enventory management system",
    metric: "In progress",
    metricContext: "Building toward launch, exam workflows in testing",
    caseStudyUrl: "#",
    images: [
      {
        mobile: "/project/jaaziel-landing-page-mobile.webp",
        tablet: "/project/jaaziel-landing-page -tablet.webp",
        desktop: "/project/jaaziel-landing-page-desktop.webp",
      },
    ],
  },
];

const TOTAL = projects.length;

// --- Animation configuration ---
const EASE = [0.32, 0.72, 0, 1] as const;
const DURATION = 0.75;

const pushVariants: Variants = {
  enter: (dir: number) => ({ y: dir > 0 ? "100%" : "-100%" }),
  center: { y: "0%", transition: { duration: DURATION, ease: EASE } },
  exit: (dir: number) => ({
    y: dir > 0 ? "-100%" : "100%",
    transition: { duration: DURATION, ease: EASE },
  }),
};

const flipVariants: Variants = {
  enter: (dir: number) => ({
    rotateX: dir > 0 ? -90 : 90,
    y: dir > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: {
    rotateX: 0,
    y: 0,
    opacity: 1,
    transition: { duration: DURATION, ease: EASE },
  },
  exit: (dir: number) => ({
    rotateX: dir > 0 ? 90 : -90,
    y: dir > 0 ? -40 : 40,
    opacity: 0,
    transition: { duration: DURATION, ease: EASE },
  }),
};

const reducedVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

// --- Image slider, now using srcset across mobile/tablet/desktop variants ---
type ProjectImage = { mobile: string; tablet: string; desktop: string };

const ImageSlider = memo(
  ({
    images,
    projectTitle,
  }: {
    images: ProjectImage[];
    projectTitle: string;
  }) => {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
      setCurrent(0);
    }, [images]);

    useEffect(() => {
      if (paused || images.length <= 1) return;
      timerRef.current = setInterval(
        () => setCurrent((p) => (p + 1) % images.length),
        4000,
      );
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }, [paused, images.length]);

    if (!images.length) return null;

    return (
      <div
        className="relative w-full h-full overflow-hidden rounded-sm bg-[#141414] border border-[#1a1a1a]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex w-full h-full transition-transform duration-700 ease-ios-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, i) => (
            <div key={i} className="w-full h-full flex-shrink-0">
              <img
                src={img.desktop}
                srcSet={`${img.mobile} 960w, ${img.tablet} 1600w, ${img.desktop} 1560w`}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 780px"
                alt={`${projectTitle} screenshot ${i + 1}`}
                className="w-full h-full object-cover object-top opacity-90 hover:opacity-100 transition-opacity duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10 p-1.5 sm:p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
            {images.map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  current === idx ? "w-6 bg-[#FF5733]" : "w-1.5 bg-zinc-500 hover:bg-zinc-300"
                }`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  },
);

ImageSlider.displayName = "ImageSlider";

// --- Main component ---
const Projects = () => {
  const containerRef = useRef<HTMLElement>(null);
  const bounds = useRef({ top: 0, height: 0, vh: 0 });
  const prevIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const shouldReduceMotion = useReducedMotion();

  const updateBounds = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    bounds.current = {
      top: rect.top + scrollTop,
      height: rect.height,
      vh: window.innerHeight,
    };
  }, []);

  useEffect(() => {
    updateBounds();

    const handleScroll = () => {
      const { top, height, vh } = bounds.current;
      const scrollY = window.scrollY;
      const start = top - vh * 0.5;
      const end = top + height - vh;
      const raw = (scrollY - start) / (end - start);
      const clamped = Math.max(0, Math.min(1, raw));

      const rawIndex = clamped * TOTAL;
      const nextIndex = Math.min(TOTAL - 1, Math.max(0, Math.floor(rawIndex)));

      if (nextIndex !== prevIndexRef.current) {
        setDirection(nextIndex > prevIndexRef.current ? 1 : -1);
        prevIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const throttled = () => requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", throttled, { passive: true });
    window.addEventListener("resize", updateBounds);

    return () => {
      window.removeEventListener("scroll", throttled);
      window.removeEventListener("resize", updateBounds);
    };
  }, [updateBounds]);

  const project = projects[activeIndex];
  const pVariants = shouldReduceMotion ? reducedVariants : pushVariants;
  const tVariants = shouldReduceMotion ? reducedVariants : flipVariants;

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative bg-[#080807] w-full text-white"
      style={{ height: `calc(${TOTAL * 150}vh + 200px)` }}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-30 bg-[#080807]/90 backdrop-blur-md border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 sm:py-6 flex items-center justify-between gap-4">
          <h2 className="font-heading font-extrabold text-base sm:text-xl lg:text-2xl text-white truncate">
            Success Stories
          </h2>
          <div className="flex items-center gap-3 sm:gap-4 font-mono text-xs sm:text-sm tracking-[0.2em] flex-shrink-0">
            <span className="text-white">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="w-6 sm:w-8 h-[1px] bg-[#1a1a1a]" />
            <span className="text-zinc-600">
              {String(TOTAL).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Fixed stage */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center pt-16 sm:pt-20">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-16 h-full items-start lg:items-center pt-2 sm:pt-4 lg:pt-0">
            {/* Left column, text */}
            <div className="lg:col-span-4 flex flex-col relative h-[280px] sm:h-[340px] lg:h-[500px] justify-center z-10">
              {/* Title */}
              <div
                style={{ perspective: "1000px" }}
                className="relative h-12 sm:h-16 lg:h-28 mb-2 sm:mb-4 lg:mb-6 shrink-0 z-10"
              >
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={`title-${activeIndex}`}
                    custom={direction}
                    variants={tVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    style={{
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                      transformOrigin: "center left",
                    }}
                    className="absolute inset-0 flex items-start"
                  >
                    <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-6xl leading-[1.05] tracking-tight">
                      {project.title}
                    </h2>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Description + metric + CTA */}
              <div className="relative flex-1 w-full overflow-hidden z-10 flex items-center">
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={`content-${activeIndex}`}
                    custom={direction}
                    variants={pVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 flex flex-col gap-3 sm:gap-4 lg:gap-6 justify-center"
                  >
                    <p className="font-body text-xs sm:text-sm lg:text-lg text-zinc-400 leading-relaxed line-clamp-3 lg:line-clamp-none">
                      {project.description}
                    </p>

                    <div className="flex flex-col gap-0.5 sm:gap-1">
                      <span className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#FF5733] leading-none">
                        {project.metric}
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs tracking-[0.1em] uppercase text-zinc-500">
                        {project.metricContext}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:gap-3 pt-1 sm:pt-2">
                      <a
                        href={project.caseStudyUrl}
                        target={project.caseStudyUrl !== "#" ? "_blank" : undefined}
                        rel={project.caseStudyUrl !== "#" ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-1.5 sm:gap-2 bg-[#FF5733] hover:bg-[#e04a29] transition-all duration-300 text-white font-mono font-medium text-[10px] sm:text-xs tracking-[0.15em] uppercase px-3.5 sm:px-5 py-2 sm:py-3 rounded-full"
                      >
                        View case study
                        <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right column, image */}
            <div className="lg:col-span-8 relative w-full h-[200px] sm:h-[260px] lg:h-[550px] overflow-hidden rounded-md shadow-2xl">
              <AnimatePresence custom={direction} initial={false}>
                <motion.div
                  key={`image-${activeIndex}`}
                  custom={direction}
                  variants={pVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0"
                >
                  <ImageSlider
                    images={project.images}
                    projectTitle={project.title}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;