import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import React, { memo, useCallback, useEffect, useRef, useState } from "react";

// --- Data ---
const projects = [
  {
    title: "Acadex",
    description:
      "An academic resource platform for HTU students to upload, browse, and download lecture notes and past questions, with department and level filters, a community forum, premium access via Paystack, and role-based admin tools.",
    tags: ["Next.js", "TypeScript", "NextAuth", "Tailwind CSS"],
    status: "live",
    liveUrl: "https://acadex-beta.vercel.app/",
    githubUrl: "https://github.com/Sloane-J/acadex",
    images: [
      { src: "/acadex/acadex-landing-page.JPG" },
      { src: "/acadex/acadex-login-page.JPG" },
      { src: "/acadex/acadex-forum.JPG" },
    ],
    results: [
      { stat: "↑ 40%", label: "Faster resource lookup" },
      { stat: "500+", label: "Active HTU students" },
    ],
    caseStudyUrl: "#", // link this once the case study page exists
  },
  {
    title: "MabeCare Foundation",
    description:
      "Built for a nonprofit in Ho, Volta Region supporting maternal health, motherhood, and child welfare. Includes a donations platform with Paystack integration, an admin PWA dashboard, and email notifications.",
    tags: ["Astro", "React", "Shadcn"],
    status: "live",
    liveUrl: "https://mabecare-foundation.vercel.app/",
    githubUrl: "https://github.com/Sloane-J/MabeCare-Foundation-website/",
    images: [{ src: "/blog/MummyCare-HeroSection.JPG" }],
    results: [
      { stat: "↑ 40%", label: "Faster resource lookup" },
      { stat: "500+", label: "Active HTU students" },
    ],
    caseStudyUrl: "#", // link this once the case study page exists
  },
  {
    title: "Affiliate Nexus",
    description:
      "A platform for personalized coaching in affiliate marketing and lifestyle optimization, including training, coaching sessions, and self-paced courses.",
    tags: ["React.js", "TypeScript", "Astro.js", "Tailwind CSS", "Framer Motion"],
    status: "live",
    liveUrl: "https://affiliate-nexus.vercel.app/",
    githubUrl: "https://github.com/fairy-app",
    images: [
      { src: "/images/affiliate-nexus-1.png" },
      { src: "/images/affiliate-nexus-2.png" },
      { src: "/images/affiliate-nexus-3.png" },
    ],
    results: [
      { stat: "↑ 40%", label: "Faster resource lookup" },
      { stat: "500+", label: "Active HTU students" },
    ],
    caseStudyUrl: "#", // link this once the case study page exists
  },
  {
    title: "Q-Vault",
    description:
      "A web platform that streamlines the examination process for educational institutions, with tools for admins, educators, and students.",
    tags: ["Laravel", "Tailwind CSS", "Livewire"],
    status: "in-development",
    liveUrl: "#",
    githubUrl: "https://github.com/Q-Vault",
    images: [
      { src: "/blog/q-vault.webp" },
      { src: "/blog/q-vault-admin.webp" },
    ],
    results: [
      { stat: "↑ 40%", label: "Faster resource lookup" },
      { stat: "500+", label: "Active HTU students" },
    ],
    caseStudyUrl: "#", // link this once the case study page exists
  },
];

// --- ImageSlider ---
const ImageSlider = memo(
  ({
    images,
    projectTitle,
    isVisible,
  }: {
    images: { src: string }[];
    projectTitle: string;
    isVisible: boolean;
  }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const goToNext = useCallback(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, [images.length]);

    const goToPrevious = useCallback(() => {
      setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }, [images.length]);

    const goToSlide = useCallback((index: number) => {
      setCurrentIndex(index);
    }, []);

    useEffect(() => {
      if (!isVisible || isPaused || images.length <= 1) return;
      autoPlayRef.current = setInterval(goToNext, 4000);
      return () => {
        if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      };
    }, [isVisible, isPaused, goToNext, images.length]);

    if (!images || images.length === 0) return null;

    return (
      <div
        className="relative w-full h-full overflow-hidden group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="flex w-full h-full transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={index} className="w-full h-full flex-shrink-0 bg-[#111]">
              <img
                src={image.src}
                alt={`${projectTitle} screenshot ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center bg-black/60 hover:bg-black/80 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 rounded-sm z-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center bg-black/60 hover:bg-black/80 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 rounded-sm z-10"
              aria-label="Next image"
            >
              <ChevronRight size={14} />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`h-0.5 rounded-none transition-all duration-300 ${
                    currentIndex === idx
                      ? "w-6 bg-[#FF5733]"
                      : "w-2 bg-white/30"
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    );
  },
);

ImageSlider.displayName = "ImageSlider";

// --- ProjectCard ---
const ProjectCard = memo(
  ({
    project,
    index,
    sectionProgress,
    totalProjects,
  }: {
    project: (typeof projects)[0];
    index: number;
    sectionProgress: number;
    totalProjects: number;
  }) => {
    const segmentSize = 1 / totalProjects;
    const start = index * segmentSize;
    const localProgress = (sectionProgress - start) / segmentSize;

    if (localProgress < -0.5 || localProgress > 1.5) return null;

    const clampedProgress = Math.max(0, Math.min(1, localProgress));
    const isActive = clampedProgress > 0 && clampedProgress < 1;

    const opacity =
      localProgress < 0
        ? 0
        : localProgress < 0.2
          ? localProgress * 5
          : localProgress > 0.8
            ? (1 - localProgress) * 5
            : 1;

    const scale =
      localProgress < 0.2
        ? 0.9 + localProgress * 0.5
        : localProgress > 0.8
          ? 1 - (localProgress - 0.8) * 0.25
          : 1;

    const reveal = (threshold: number) =>
      Math.max(0, Math.min(1, (clampedProgress - threshold) * 8));

    const titleY = (1 - reveal(0.1)) * 40;
    const titleOp = reveal(0.1);
    const descY = (1 - reveal(0.15)) * 30;
    const descOp = reveal(0.15);
    const tagsY = (1 - reveal(0.2)) * 20;
    const tagsOp = reveal(0.2);
    const imgScale = 0.95 + reveal(0.1) * 0.05;

    return (
      <div
        className="absolute inset-0 w-full h-full flex items-center justify-center will-change-transform"
        style={{
          opacity: Math.max(0, Math.min(1, opacity)),
          transform: `scale(${scale})`,
          zIndex: isActive ? 10 : 0,
          pointerEvents: isActive ? "auto" : "none",
        }}
      >
        <div className="w-full max-w-6xl mx-auto px-6 lg:px-10">
          {/* Section label row */}
          <div
            className="flex items-center justify-between mb-6 pb-4 border-b border-[#1a1a1a]"
            style={{ opacity: titleOp, transform: `translateY(${titleY}px)` }}
          >
            <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-zinc-400">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(totalProjects).padStart(2, "0")}
            </span>
            <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-zinc-400">
              002 / Selected works
            </span>
          </div>

          {/* Main card grid */}
          <div className="grid lg:grid-cols-2 border border-[#1a1a1a] bg-[#080807]">
            {/* Left — text */}
            <div className="flex flex-col gap-6 p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#1a1a1a]">
              {/* Big ghost number */}
              <span
                className="font-heading font-extrabold text-[6rem] leading-none text-[#FF5733]/5 select-none"
                style={{ opacity: titleOp }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div
                className="-mt-10 flex flex-col gap-3"
                style={{
                  transform: `translateY(${titleY}px)`,
                  opacity: titleOp,
                }}
              >
                <div className="flex items-center gap-3">
                  <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-white leading-tight">
                    {project.title}
                  </h2>
                  {project.status === "in-development" && (
                    <span className="font-mono text-[11px] tracking-wide uppercase text-[#FF5733] border border-[#FF5733]/40 px-2 py-0.5 rounded-sm">
                      In development
                    </span>
                  )}
                </div>
              </div>

              <div
                style={{ transform: `translateY(${descY}px)`, opacity: descOp }}
              >
                <p className="font-body text-sm text-zinc-400 leading-[1.8]">
                  {project.description}
                </p>
              </div>

              <div
                className="flex flex-wrap gap-1.5"
                style={{ transform: `translateY(${tagsY}px)`, opacity: tagsOp }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[12px] tracking-wide text-[#555] border border-[#222] px-2.5 py-1 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Results block */}
              {project.results && (
                <div
                  className="flex flex-wrap items-center gap-6 pt-2"
                  style={{ transform: `translateY(${tagsY}px)`, opacity: tagsOp }}
                >
                  {project.results.map((r) => (
                    <div key={r.label} className="flex flex-col">
                      <span className="font-heading font-bold text-2xl text-[#FF5733]">
                        {r.stat}
                      </span>
                      <span className="font-mono text-[11px] tracking-wide uppercase text-zinc-500">
                        {r.label}
                      </span>
                    </div>
                  ))}
                  {project.caseStudyUrl && (
                    <a
                      href={project.caseStudyUrl}
                      className="font-mono text-[12px] tracking-[0.1em] uppercase text-zinc-400 hover:text-white transition-colors ml-auto"
                    >
                      View case study →
                    </a>
                  )}
                </div>
              )}
              
              {/* Buttons */}
              <div
                className="flex gap-3 mt-auto pt-6 border-t border-[#1a1a1a]"
                style={{ opacity: tagsOp }}
              >
                {project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FF5733] hover:opacity-85 transition-opacity text-white font-heading font-bold text-sm tracking-wide px-5 py-3 rounded-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live demo
                  </a>
                )}
              
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#222] hover:border-[#444] hover:text-white transition-colors text-[#555] font-mono text-[11px] tracking-[0.08em] px-5 py-3 rounded-sm"
                >
                  <Github className="w-3.5 h-3.5" />
                  Code
                </a>
              </div>
            </div>

            {/* Right — image */}
            <div
              className="relative w-full aspect-video lg:aspect-auto lg:min-h-[360px] bg-[#0d0d0c]"
              style={{
                transform: `scale(${imgScale})`,
                opacity: titleOp,
              }}
            >
              <ImageSlider
                images={project.images}
                projectTitle={project.title}
                isVisible={isActive}
              />
            </div>
          </div>
        </div>
      </div>
    );
  },
);

ProjectCard.displayName = "ProjectCard";

// --- Main Component ---
const Projects = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const bounds = useRef({ top: 0, height: 0, vh: 0 });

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
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const throttledScroll = () => requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", throttledScroll, { passive: true });
    window.addEventListener("resize", updateBounds);

    return () => {
      window.removeEventListener("scroll", throttledScroll);
      window.removeEventListener("resize", updateBounds);
    };
  }, [updateBounds]);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative bg-[#080807] w-full"
      style={{ height: `calc(${projects.length * 150}vh + 200px)` }}
    >
      {/* Section header */}
      <div className="sticky top-0 z-20 bg-[#080807] border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-6 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#FF5733]">
              002 / Selected works
            </span>
          </div>
          <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-zinc-400">
            {projects.length} projects
          </span>
        </div>
      </div>

      {/* Scrolling project cards */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {projects.map((project, i) => (
          <ProjectCard
            key={i}
            project={project}
            index={i}
            totalProjects={projects.length}
            sectionProgress={progress}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;