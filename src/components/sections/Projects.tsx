"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";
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
      "An academic resource platform for HTU students to upload, browse, and download lecture notes and past questions, with department and level filters, a community forum, premium access via Paystack, and role-based admin tools.",
    tags: ["Full Stack Development", "Payment Integration", "Authentication", "Database Architecture"],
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
    tags: ["Website Development", "SEO", "Payment Integration", "Content Management"],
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
    tags: ["Full Stack Development", "Admin Dashboard", "Authentication", "Exam Management System"],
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
    y: dir > 0 ? "100%" : "-100%"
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
    opacity: 0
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
  ({ images, projectTitle }: { images: { src: string }[]; projectTitle: string }) => {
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
        className="relative w-full h-full overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex w-full h-full transition-transform duration-700 ease-ios-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, i) => (
            <div key={i} className="w-full h-full flex-shrink-0 bg-[#111]">
              <img
                src={img.src}
                alt={`${projectTitle} screenshot ${i + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-0.5 rounded-none transition-all duration-300 ${
                  current === idx ? "w-6 bg-[#FF5733]" : "w-2 bg-white/30"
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
      className="relative bg-[#080807] w-full"
      style={{ height: `calc(${TOTAL * 150}vh + 200px)` }}
    >
      {/* Section header */}
      <div className="sticky top-0 z-20 bg-[#080807] border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
          <span className="font-mono text-[11px] lg:text-[12px] tracking-[0.2em] uppercase text-[#FF5733]">
            002 / Selected works
          </span>
          <span className="font-mono text-[11px] lg:text-[12px] tracking-[0.2em] uppercase text-zinc-400">
            {String(activeIndex + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Fixed stage */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        <div className="w-full px-6 lg:px-10">
          <div className="grid lg:grid-cols-5 border border-[#1a1a1a] bg-[#080807] min-h-[550px] lg:min-h-[500px]">
            {/* Left Column: Text content */}
            <div className="lg:col-span-2 flex flex-col p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-[#1a1a1a] h-[350px] lg:h-auto">
              {/* Title Section */}
              <div
                style={{ perspective: "1000px" }}
                className="relative h-12 lg:h-16 overflow-hidden mb-4 shrink-0"
              >
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={`title-${activeIndex}`}
                    custom={direction}
                    variants={tVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden", transformOrigin: "center center" }}
                    className="absolute inset-0 flex items-center"
                  >
                    <h2 className="font-heading font-extrabold text-2xl lg:text-3xl text-white leading-tight">
                      {project.title}
                    </h2>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Description & Links Section */}
              <div className="relative flex-1 overflow-hidden">
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={`content-${activeIndex}`}
                    custom={direction}
                    variants={pVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 flex flex-col"
                  >
                    {/* Spacer pushes the content below down */}
                    <div className="flex-1" />

                    {/* Wrapper for description and tags positioned above the buttons */}
                    <div className="flex flex-col gap-4 mb-4">
                      <p className="font-body text-sm text-zinc-400 leading-[1.6] lg:leading-[1.8] line-clamp-4 lg:line-clamp-none">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 shrink-0">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] lg:text-[11px] tracking-wide text-[#888] border border-[#222] px-2 py-1 rounded-sm bg-[#111]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Buttons block */}
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-[#1a1a1a] shrink-0">
                      {project.liveUrl !== "#" && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#FF5733] hover:bg-[#e04a29] transition-colors text-white font-heading font-bold text-xs lg:text-sm tracking-wide px-4 py-2.5 rounded-sm"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Check live
                        </a>
                      )}
                      <a
                        href={project.caseStudyUrl}
                        className="inline-flex items-center gap-2 border border-[#222] hover:border-[#444] hover:text-white transition-colors text-[#666] font-mono text-[10px] lg:text-[11px] tracking-[0.08em] px-4 py-2.5 rounded-sm"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Case study
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="lg:col-span-3 relative w-full h-[250px] lg:h-auto bg-[#0d0d0c] overflow-hidden">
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
                  <ImageSlider images={project.images} projectTitle={project.title} />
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
