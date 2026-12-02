"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { memo, useMemo, useState } from "react";

const projects = [
  {
    title: "Aedes",
    description:
      "A mobile and web applicaton for students to find new hostels without the stress and agent fees, inbuilt hostel management for hostel owner on the web",
    tags: ["SaaS"],
    image: "/acadex/acadex-landing-page.JPG",
    href: "https://velora.ve-io.workers.dev",
  },
  {
    title: "Acadex",
    description:
      "A comprehensive student portal to share study materials, plan coursework with Kanban boards, and collaborate using forums and an AI assistant.",
    tags: ["E-Learning"],
    image: "/acadex/acadex-landing-page.JPG",
    href: "https://acadex-beta.vercel.app/",
  },
  {
    title: "MabeCare Foundation",
    description:
      "A complete web and donation platform for a maternal and child welfare NGO, featuring automated payment processing, real-time donation tracking, and a custom administrative dashboard.",
    tags: ["Nonprofit", "Website"],
    image: "/blog/MummyCare-HeroSection.JPG",
    href: "https://mabecare-foundation.vercel.app/",
  },
  {
    title: "Jaaziel",
    description:
      "An end-to-end e-commerce and retail platform combining an online storefront with a real-time POS, integrated payment gateway, and role-based access control for cashiers and managers.",
    tags: ["E-Commerce"],
    image: "/blog/jaaziel-trading-hero.JPG",
    href: "https://jaaziel-trading.vercel.app/",
  },
  {
    title: "Affiliate Nexus",
    description:
      "A coaching and e-learning platform offering mentorship and practical courses in affiliate marketing, digital marketing, graphic design, and product importation.",
    tags: ["E-Learning",],
    image: "/images/affiliate-nexus-1.png",
    href: "https://affiliate-nexus.vercel.app/",
  },
  {
    title: "Q-Vault",
    description:
      "An academic past-question portal enabling students to search, upload, and download past exam papers, supported by an administrative dashboard to monitor resource downloads and platform analytics.",
    tags: ["EdTech",],
    image: "/blog/q-vault.webp",
    href: "#",
  },
];

const allCategories = [
  "All Projects",
  ...Array.from(new Set(projects.flatMap((p) => p.tags))),
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [activeTitle, setActiveTitle] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (activeFilter === "All Projects") return projects;
    return projects.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  const activeProject = filtered.find((p) => p.title === activeTitle);

  /* floating preview follows the cursor */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 180, damping: 22, mass: 0.6 });
  const rotate = useTransform(useVelocity(sx), [-900, 900], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  return (
    <section className="relative text-[rgb(var(--foreground))] pt-[76px] pb-24 sm:pb-32 px-6 lg:px-10">
      <div className="max-w-6xl mx-auto w-full">
        {/* ---------- header ---------- */}
        <div className="pt-10 sm:pt-16 pb-10 sm:pb-14 border-b border-[rgb(var(--foreground))]/10">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-[rgb(var(--accent))] font-semibold block mb-4"
          >
            {"// Selected Works"}
          </motion.span>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <motion.h1
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
              className="font-heading font-normal text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight"
            >
              Success{" "}
              <span className="text-[rgb(var(--accent))]">stories</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-mono text-xs tracking-[0.2em] uppercase text-[rgb(var(--muted))] font-semibold pb-2"
            >
              ({String(filtered.length).padStart(2, "0")}{" "}
              {filtered.length === 1 ? "Case" : "Cases"})
            </motion.p>
          </div>

          {/* ---------- filters ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
            className="mt-10 flex items-center gap-3 overflow-x-auto pb-1 -mx-1 px-1"
            role="tablist"
            aria-label="Filter case studies by category"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[rgb(var(--muted))] shrink-0">
              Filter —
            </span>
            {allCategories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(cat);
                    setActiveTitle(null);
                  }}
                  className={`relative shrink-0 rounded-full px-4 py-2 font-body text-xs font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--accent))] ${
                    isActive
                      ? "text-[rgb(var(--background))]"
                      : "text-[rgb(var(--foreground))]/60 hover:text-[rgb(var(--foreground))]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filterPill"
                      className="absolute inset-0 bg-[rgb(var(--foreground))] rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* ---------- index list ---------- */}
        <motion.div
          layout
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setActiveTitle(null)}
          className="relative"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.href}
                target={project.href !== "#" ? "_blank" : undefined}
                rel={project.href !== "#" ? "noopener noreferrer" : undefined}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}
                onMouseEnter={() => setActiveTitle(project.title)}
                className="group relative flex flex-col md:flex-row md:items-center gap-3 md:gap-10 py-8 md:py-10 border-b border-[rgb(var(--foreground))]/10 outline-none focus-visible:bg-[rgb(var(--accent))]/5"
              >
                {/* hover wash */}
                <span className="absolute inset-0 -mx-4 md:-mx-6 rounded-xl bg-[rgb(var(--accent))]/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* index */}
                <span className="relative font-mono text-[11px] tracking-[0.2em] text-[rgb(var(--muted))] md:w-10 shrink-0">
                  0{i + 1}
                </span>

                {/* title + description */}
                <div className="relative flex-1 min-w-0">
                  <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[rgb(var(--accent))]">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 font-body text-sm text-[rgb(var(--muted))] leading-relaxed max-w-xl line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* tags */}
                <div className="relative flex flex-wrap md:flex-col md:items-end gap-x-3 gap-y-1 md:w-36 shrink-0">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] tracking-[0.15em] uppercase text-[rgb(var(--muted))]"
                    >
                      #{tag.toLowerCase().replace(/\s+/g, "-")}
                    </span>
                  ))}
                </div>

                {/* arrow */}
                <span className="relative hidden md:flex w-11 h-11 rounded-full border border-[rgb(var(--foreground))]/20 items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[rgb(var(--foreground))] group-hover:text-[rgb(var(--background))] group-hover:border-[rgb(var(--foreground))] group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>

                {/* mobile arrow */}
                <span className="absolute top-8 right-0 md:hidden text-[rgb(var(--muted))]">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ---------- footer note ---------- */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 text-center font-mono text-[11px] tracking-[0.2em] uppercase text-[rgb(var(--muted))]"
        >
          More in the archive — hover a project to preview
        </motion.p>
      </div>

      {/* ---------- floating cursor preview (desktop only) ---------- */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
      >
        <motion.div style={{ rotate }}>
          <AnimatePresence mode="popLayout">
            {activeProject && (
              <motion.div
                key={activeProject.title}
                initial={{ opacity: 0, scale: 0.75, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 4 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="relative -translate-x-1/2 -translate-y-[110%] w-[24rem] aspect-[4/3] overflow-hidden rounded-md shadow-[0_30px_80px_rgba(0,0,0,0.25)] bg-[rgb(var(--foreground))]"
              >
                <img
                  src={activeProject.image}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/800x600/ececec/111111?text=" +
                      encodeURIComponent(activeProject.title);
                  }}
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[rgb(var(--background))]/90 backdrop-blur px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.15em] uppercase text-[rgb(var(--foreground))]">
                  View case
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default memo(CaseStudies);