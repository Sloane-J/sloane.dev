"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// --- Data ---
const projects = [
  {
    title: "Acadex",
    description:
      "An academic resource platform for HTU students to upload, browse, and download lecture notes and past questions, with study forums and Paystack integration.",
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
      "A complete web and donation platform for a maternal and child welfare NGO, featuring automated payment processing, real-time donation tracking, and a custom administrative dashboard.",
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
      "A coaching and e-learning platform offering mentorship and practical courses in affiliate marketing, digital marketing, graphic design, and product importation.",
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
    title: "Jaaziel Trading",
    description:
      "A unified e-commerce and retail platform combining an online storefront with a real-time POS, integrated payment gateway, and role-based access control for cashiers and managers.",
    metric: "In progress",
    metricContext: "Building toward launch, workflow testing phase",
    caseStudyUrl: "#",
    images: [
      {
        mobile: "/project/jaaziel-landing-page-mobile.webp",
        tablet: "/project/jaaziel-landing-page-tablet.webp",
        desktop: "/project/jaaziel-landing-page-desktop.webp",
      },
    ],
  },
];

const TOTAL = projects.length;

// --- Animation configuration ---
const EASE = [0.32, 0.72, 0, 1] as const;
const DURATION = 0.75;

const stackVariants: Variants = {
  enter: (dir: number) => ({
    y: dir > 0 ? "100%" : "-20%",
    scale: dir > 0 ? 1 : 0.9,
    opacity: dir > 0 ? 1 : 0.5,
    zIndex: dir > 0 ? 2 : 1,
  }),
  center: {
    y: "0%",
    scale: 1,
    opacity: 1,
    zIndex: 2,
    transition: { duration: DURATION, ease: EASE },
  },
  exit: (dir: number) => ({
    y: dir > 0 ? "-20%" : "100%",
    scale: dir > 0 ? 0.9 : 1,
    opacity: dir > 0 ? 0 : 1,
    zIndex: dir > 0 ? 1 : 2,
    transition: { duration: DURATION, ease: EASE },
  }),
};

const textContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const textItemVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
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
        className="relative w-full h-full overflow-hidden flex items-center justify-center"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex w-full h-full transition-transform duration-700 ease-ios-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, i) => (
            <div
              key={i}
              className="w-full h-full flex-shrink-0 flex items-center justify-center p-0"
            >
              <img
                src={img.desktop}
                srcSet={`${img.mobile} 960w, ${img.tablet} 1600w, ${img.desktop} 1560w`}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 680px"
                alt={`${projectTitle} screenshot ${i + 1}`}
                className="w-full aspect-video object-cover object-top transition-opacity duration-500 shadow-xl"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10 p-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
            {images.map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  current === idx
                    ? "w-6 bg-[#FF5733]"
                    : "w-1.5 bg-zinc-500 hover:bg-zinc-300"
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
  const cardVariants = shouldReduceMotion ? reducedVariants : stackVariants;
  const tVariants = shouldReduceMotion ? reducedVariants : flipVariants;

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative bg-[#080807] w-full text-white"
      style={{ height: `calc(${TOTAL * 150}vh + 200px)` }}
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-30 bg-[#080807]/90 backdrop-blur-md border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 sm:py-6 flex items-center justify-between gap-4">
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

      {/* Fixed Stage */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center pt-16 sm:pt-20">
        <div className="w-full max-w-6xl mx-auto px-6 lg:px-10">
          {/* Equal 50/50 Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 h-[480px] sm:h-[500px] lg:h-[520px] items-center">

            {/* Left Column: Vertically Centered Text Card */}
            <div className="relative w-full h-full flex flex-col justify-center">
              {/* Animated Content Wrapper */}
              <div className="relative w-full h-full overflow-hidden">
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={`content-${activeIndex}`}
                    variants={textContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="absolute inset-0 flex flex-col justify-center gap-6 sm:gap-8"
                  >
                    {/* Animated Title */}
                    <motion.div
                      variants={textItemVariants}
                      style={{ perspective: "1000px" }}
                      className="relative shrink-0"
                    >
                      <h2 className="font-heading font-normal text-sm sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
                        {project.title}
                      </h2>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                      variants={textItemVariants}
                      className="font-body text-sm sm:text-base lg:text-lg text-zinc-400 leading-relaxed max-w-md"
                    >
                      {project.description}
                    </motion.p>

                    {/* Key Metric */}
                    <motion.div variants={textItemVariants} className="flex flex-col gap-1">
                      <span className="font-heading font-normal text-sm sm:text-4xl lg:text-5xl text-[#FF5733] leading-none">
                        {project.metric}
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs tracking-[0.1em] uppercase text-zinc-500">
                        {project.metricContext}
                      </span>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div variants={textItemVariants} className="pt-2">
                      <a
                        href={project.caseStudyUrl}
                        target={project.caseStudyUrl !== "#" ? "_blank" : undefined}
                        rel={project.caseStudyUrl !== "#" ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-2 bg-[#FF5733] hover:bg-[#e04a29] transition-all duration-300 text-white font-mono font-sm text-xs tracking-[0.15em] uppercase px-5 sm:px-6 py-3 rounded-full"
                      >
                        View case study
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </a>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column: 16:9 Display Image Frame */}
            <div className="relative w-full aspect-video sm:aspect-[16/10] lg:h-full flex items-center justify-center overflow-hidden">
              <AnimatePresence custom={direction} initial={false}>
                <motion.div
                  key={`image-${activeIndex}`}
                  custom={direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 flex items-center justify-center"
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