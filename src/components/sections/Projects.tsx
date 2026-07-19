"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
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
      "An academic resource platform for HTU students to upload, browse, and download lecture notes and past questions, with filters, a forum, Paystack payments, and admin tools.",
    tags: [
      "Full Stack Development",
      "Payment Integration",
      "Database Architecture",
    ],
    liveUrl: "https://acadex-beta.vercel.app/",
    caseStudyUrl: "#",
    images: [
      { src: "/acadex/acadex-landing-page.JPG" },
      // { src: "/acadex/acadex-login-page.JPG" },
      // { src: "/acadex/acadex-forum.JPG" },
    ],
  },
  {
    title: "MabEcare Foundation",
    description:
      "Built for a nonprofit supporting maternal health, motherhood, and child welfare.",
    tags: [
      "Website Development",
      "SEO",
      "Payment Integration",
    ],
    liveUrl: "https://mabecare-foundation.vercel.app/",
    caseStudyUrl: "#",
    images: [{ src: "/blog/MummyCare-HeroSection.JPG" }],
  },
  {
    title: "Affiliate Nexus",
    description:
      "A platform for personalized coaching in affiliate marketing and lifestyle optimization, including training, coaching sessions, and self-paced courses.",
    tags: ["Frontend Development", "E-Learning Platform", "Course Management"],
    liveUrl: "https://affiliate-nexus.vercel.app/",
    caseStudyUrl: "#",
    images: [
      { src: "/images/affiliate-nexus-1.png" },
      // { src: "/images/affiliate-nexus-2.png" },
      // { src: "/images/affiliate-nexus-3.png" },
    ],
  },
  {
    title: "Q-Vault",
    description:
      "A web platform that streamlines the examination process for educational institutions, with tools for admins, educators, and students.",
    tags: [
      "Full Stack Development",
      "Admin Dashboard",
      "Authentication",
    ],
    liveUrl: "#",
    caseStudyUrl: "#",
    images: [
      { src: "/blog/q-vault.webp" },
      // { src: "/blog/q-vault-admin.webp" },
    ],
  },
];

const TOTAL = projects.length;

// --- Refined Animation Configuration ---
const EASE = [0.32, 0.72, 0, 1] as const;
const DURATION = 0.55;

// --- Push variants ---
const pushVariants: Variants = {
  enter: (dir: number) => ({
    y: dir > 0 ? "100%" : "-100%",
  }),
  center: {
    y: "0%",
    transition: { duration: DURATION, ease: EASE },
  },
  exit: (dir: number) => ({
    y: dir > 0 ? "-100%" : "100%",
    transition: { duration: DURATION, ease: EASE },
  }),
};

// --- Title flip variants ---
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

// --- Image slider ---
const ImageSlider = memo(
  ({
    images,
    projectTitle,
  }: {
    images: { src: string }[];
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
        4000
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
                src={img.src}
                alt={`${projectTitle} screenshot ${i + 1}`}
                className="w-full h-full object-cover object-top opacity-90 hover:opacity-100 transition-opacity duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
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
  }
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
      {/* Top Header / Progress indicator */}
      <div className="sticky top-0 z-30 bg-[#080807]/90 backdrop-blur-md border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex items-center justify-between">
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-[#FF5733]">
            002 / Selected Works
          </span>
          <div className="flex items-center gap-4 font-mono text-sm tracking-[0.2em]">
            <span className="text-white">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="w-8 h-[1px] bg-[#1a1a1a]"></span>
            <span className="text-zinc-600">
              {String(TOTAL).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Fixed stage layout */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center pt-20">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10">
          
          {/* Main Grid Setup */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 h-full items-center">
            
            {/* Left Column: Typography & Text content */}
            <div className="lg:col-span-4 flex flex-col relative h-[420px] lg:h-[500px] justify-center z-10">
              
              {/* Title Section */}
              <div
                style={{ perspective: "1000px" }}
                className="relative h-16 lg:h-28 mb-4 lg:mb-6 shrink-0 z-10"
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
                    <h2 className="font-heading font-extrabold text-4xl lg:text-6xl leading-[1.05] tracking-tight">
                      {project.title}
                    </h2>
                  </motion.div>
                </AnimatePresence>
              </div>
      
              {/* Description & Details Section - CENTERED */}
              <div className="relative flex-1 w-full overflow-hidden z-10 flex items-center">
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={`content-${activeIndex}`}
                    custom={direction}
                    variants={pVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 flex flex-col gap-6 justify-center"
                  >
                    <p className="font-body text-base lg:text-lg text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>
      
                    <div className="flex flex-wrap gap-2 shrink-0">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs tracking-[0.1em] text-zinc-300 border border-[#2a2a2a] px-3 py-1.5 rounded-full bg-[#111]/50 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
      
                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {project.liveUrl !== "#" && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2 bg-[#FF5733] hover:bg-[#e04a29] transition-all duration-300 text-white font-mono font-medium text-xs tracking-[0.15em] uppercase px-5 py-3 rounded-full"
                        >
                          Check Live
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </a>
                      )}
                      <a
                        href={project.caseStudyUrl}
                        className="group flex items-center gap-2 bg-transparent border border-[#2a2a2a] hover:border-zinc-500 transition-all duration-300 text-white font-mono font-medium text-xs tracking-[0.15em] uppercase px-5 py-3 rounded-full"
                      >
                        Case Study
                        <FileText className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
      
            {/* Right Column: Image Hero */}
            <div className="lg:col-span-8 relative w-full h-[350px] lg:h-[550px] overflow-hidden rounded-md shadow-2xl">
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