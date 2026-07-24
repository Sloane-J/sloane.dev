"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { memo, useMemo, useState } from "react";

// NOTE: metric-free here, tags reused from the categorization done earlier.
// Update image paths, descriptions, and links as real case study detail
// pages come online, currently linking out to each project's live URL.
const projects = [
  {
    title: "Acadex",
    description:
      "An academic resource platform for HTU students to upload, browse, and download lecture notes and past questions.",
    tags: ["Full Stack", "Frontend", "Backend", "Payment Integration"],
    image: "/acadex/acadex-landing-page.JPG",
    href: "https://acadex-beta.vercel.app/",
  },
  {
    title: "MabeCare Foundation",
    description:
      "Brand website and donation platform for a nonprofit supporting maternal health, motherhood, and child welfare.",
    tags: ["Frontend", "Full Stack"],
    image: "/blog/MummyCare-HeroSection.JPG",
    href: "https://mabecare-foundation.vercel.app/",
  },
  {
    title: "Affiliate Nexus",
    description:
      "A platform for personalized coaching in affiliate marketing and lifestyle optimization.",
    tags: ["Frontend", "Animation & Interaction"],
    image: "/images/affiliate-nexus-1.png",
    href: "https://affiliate-nexus.vercel.app/",
  },
  {
    title: "Q-Vault",
    description:
      "A web platform that streamlines the examination process for educational institutions.",
    tags: ["Full Stack", "Backend"],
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
    <section className="min-h-screen bg-[#E8E8E3] pt-[76px] pb-20 sm:pb-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto w-full">
        {/* Top header */}
        <div className="flex items-start justify-between border-b border-[#0D0D0C]/10 pb-6 sm:pb-8 pt-10 sm:pt-14 mb-8 sm:mb-12">
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#0D0D0C] leading-[1.05] tracking-tight">
            All success
            <br />
            stories
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          {/* Filter sidebar, horizontal scroll on mobile, vertical list on desktop */}
          <div className="lg:w-56 flex-shrink-0">
            <div className="flex items-center gap-2 mb-4 lg:mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D0D0C]/40" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8A8579]">
                Filter by service
              </span>
            </div>

            <div
              className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0"
              role="tablist"
              aria-label="Filter case studies by service"
            >
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`flex-shrink-0 text-left font-body text-sm px-4 py-2 rounded-md whitespace-nowrap transition-colors duration-200 ${
                    activeFilter === cat
                      ? "bg-[#0D0D0C] text-white"
                      : "bg-[#0D0D0C]/[0.06] text-[#4B4842] hover:bg-[#0D0D0C]/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cards grid */}
          <motion.div
            layout
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.a
                  key={project.title}
                  href={project.href}
                  target={project.href !== "#" ? "_blank" : undefined}
                  rel={project.href !== "#" ? "noopener noreferrer" : undefined}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.35, delay: i * 0.05, ease: "easeOut" }}
                  className="group flex flex-col"
                >
                  {/* Portrait, flat image */}
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#0D0D0C]/5 mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/600x800/E8E8E3/8A8579?text=" +
                          encodeURIComponent(project.title);
                      }}
                    />
                    <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <ArrowUpRight className="w-4 h-4 text-[#0D0D0C]" />
                    </div>
                  </div>

                  {/* Title + description */}
                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#0D0D0C] mb-1.5">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-[#4B4842] leading-relaxed mb-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-[0.05em] text-[#4B4842] bg-[#0D0D0C]/[0.06] px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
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