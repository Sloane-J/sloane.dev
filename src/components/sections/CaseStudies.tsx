"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { memo, useMemo, useState } from "react";

const projects = [
  {
    title: "Acadex",
    description:
      "A comprehensive student portal to share study materials, plan coursework with Kanban boards, and collaborate using forums and an AI assistant.",
    tags: ["EdTech", "SaaS"],
    image: "/acadex/acadex-landing-page.JPG",
    href: "https://acadex-beta.vercel.app/",
  },
  {
    title: "MabeCare Foundation",
    description:
      "A complete web and donation platform for a maternal and child welfare NGO, featuring automated payment processing, real-time donation tracking, and a custom administrative dashboard.",
    tags: ["Nonprofit", "Web App"],
    image: "/blog/MummyCare-HeroSection.JPG",
    href: "https://mabecare-foundation.vercel.app/",
  },
  {
    title: "Jaaziel Trading",
    description:
      "An end-to-end e-commerce and retail platform combining an online storefront with a real-time POS, integrated payment gateway, and role-based access control for cashiers and managers.",
    tags: ["E-Commerce", "Retail"],
    image: "/blog/jaaziel-trading-hero.JPG",
    href: "https://jaaziel-trading.vercel.app/",
  },
  {
    title: "Affiliate Nexus",
    description:
      "A coaching and e-learning platform offering mentorship and practical courses in affiliate marketing, digital marketing, graphic design, and product importation.",
    tags: ["E-Learning", "EdTech"],
    image: "/images/affiliate-nexus-1.png",
    href: "https://affiliate-nexus.vercel.app/",
  },
  {
    title: "Q-Vault",
    description:
      "An academic past-question portal enabling students to search, upload, and download past exam papers, supported by an administrative dashboard to monitor resource downloads and platform analytics.",
    tags: ["EdTech", "Web App"],
    image: "/blog/q-vault.webp",
    href: "#",
  },
];

const allCategories = [
  "All Projects",
  ...Array.from(new Set(projects.flatMap((p) => p.tags))),
];

function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filtered = useMemo(() => {
    if (activeFilter === "All Projects") return projects;
    return projects.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))] pt-[76px] pb-20 sm:pb-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto w-full">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 sm:pb-8 pt-10 sm:pt-14 mb-10 sm:mb-16 gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[rgb(var(--accent))] font-semibold block mb-3">
              // Selected Works
            </span>
            <h1 className="font-heading font-normal text-4xl sm:text-6xl lg:text-7xl text-[rgb(var(--foreground))] leading-[1.02] tracking-tight">
              Success stories
            </h1>
          </div>
          <p className="font-mono text-xs tracking-widest text-[rgb(var(--muted))] font-semibold uppercase">
            ({filtered.length} {filtered.length === 1 ? "Case" : "Cases"})
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Sidebar Filter — sticky/floating on scroll past the header */}
          <div className="lg:w-60 flex-shrink-0">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center gap-2 mb-4 lg:mb-6">
                <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[rgb(var(--muted))] font-semibold">
                  Filter by category
                </span>
              </div>

              <div
                className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0 transition-transform duration-300 ease-out hover:-translate-y-1"
                role="tablist"
                aria-label="Filter case studies by category"
              >
                {allCategories.map((cat) => {
                  const isActive = activeFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(cat)}
                      className={`relative text-left font-mono text-xs tracking-wider uppercase px-3 py-2 rounded-xs transition-all duration-200 whitespace-nowrap hover:translate-x-1 ${
                        isActive
                          ? "text-[rgb(var(--background))] font-medium"
                          : "text-[rgb(var(--foreground))]/75 hover:text-[rgb(var(--foreground))] font-semibold"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeFilterPill"
                          className="absolute inset-0 bg-[rgb(var(--foreground))] rounded-xs"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Flat Grid */}
          <motion.div
            layout
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 sm:gap-y-16"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.a
                  key={project.title}
                  href={project.href}
                  target={project.href !== "#" ? "_blank" : undefined}
                  rel={project.href !== "#" ? "noopener noreferrer" : undefined}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="group flex flex-col"
                >
                  {/* Flat Image Container */}
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-[rgb(var(--foreground))]/5 mb-5 rounded-xs">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/600x800/fafaf9/57534e?text=" +
                          encodeURIComponent(project.title);
                      }}
                    />

                    <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-[rgb(var(--foreground))] text-[rgb(var(--background))] opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-2 rounded-xs">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Meta Information Layout */}
                  <div className="flex flex-col flex-1">
                    <div className="flex items-baseline justify-between mb-2">
                      <h3 className="font-heading font-semibold text-xl sm:text-2xl text-[rgb(var(--foreground))] group-hover:text-[rgb(var(--accent))] transition-colors duration-200 flex items-center gap-2">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-[rgb(var(--muted))] font-semibold">
                        0{i + 1}
                      </span>
                    </div>

                    <p className="font-body text-sm text-[rgb(var(--foreground))]/80 font-normal leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Minimal Inline Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] tracking-wider uppercase text-[rgb(var(--muted))] font-semibold"
                        >
                          #{tag.toLowerCase().replace(/\s+/g, "-")}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default memo(CaseStudies);