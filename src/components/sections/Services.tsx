"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Rocket } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Frontend Engineering",
    description:
      "Marketing sites, landing pages, and interactive interfaces built with performance, accessibility, and maintainability at the core.",
    examples: "Landing pages, portfolio sites, corporate websites, interactive dashboards.",
    accent: "#FF5733",
    images: {
      mobile: "/services/frontend-service-mobile.webp",
      tablet: "/services/frontend-service-tablet.webp",
      desktop: "/services/frontend-service-desktop.webp",
    },
  },
  {
    num: "02",
    title: "Website Redesigns & Overhauls",
    description:
      "Taking outdated, slow, or clunky websites and rebuilding them with modern frameworks, clean UI, and better performance without losing existing SEO equity.",
    examples: "Legacy site migrations, framework upgrades, UI/UX modernizations, performance overhauls.",
    accent: "#FF9800",
    images: {
      mobile: "/services/website-redesign-mobile.webp",
      tablet: "/services/website-redesign-tablet.webp",
      desktop: "/services/website-redesign-desktop.webp",
    },
  },
  {
    num: "03",
    title: "Fullstack & Product Engineering",
    description:
      "End-to-end applications connecting polished frontends to robust backends, databases, and APIs. From MVPs to multi-tenant SaaS platforms with authentication, billing, and onboarding.",
    examples: "SaaS platforms, client portals, booking systems, API-driven applications.",
    accent: "#2196F3",
    images: {
      mobile: "/services/product-enginerring-mobile.webp",
      tablet: "/services/product-enginerring-tablet.webp",
      desktop: "/services/product-enginerring-desktop.webp",
    },
  },
  {
    num: "04",
    title: "Systems & Tooling",
    description:
      "CLI tools, desktop applications, automation scripts, and developer utilities. Fast, portable, and designed to run reliably across environments.",
    examples: "Terminal-based tools, desktop apps, build scripts, internal dev tooling.",
    accent: "#E91E63",
    images: {
      mobile: "/services/system-tooling-mobile.webp",
      tablet: "/services/system-tooling-tablet.webp",
      desktop: "/services/system-tooling-desktop.webp",
    },
  },
  // {
  //   num: "05",
  //   title: "Deployment, SEO & Ongoing Support",
  //   description:
  //     "Launch infrastructure, technical SEO, and continued upkeep, so what we ship keeps performing after handover.",
  //   examples: "CI/CD pipelines, hosting setup, Core Web Vitals optimization, maintenance retainers.",
  //   accent: "#4CAF50",
  //   images: { mobile: "", tablet: "", desktop: "" },
  // },
];

const rowVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function Services() {
  return (
    <section
      id="services"
      className="lg:min-h-screen flex flex-col justify-center bg-[#080807]/95 py-16 sm:py-20 px-6 lg:px-10"
    >
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10 sm:mb-16"
        >
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-5xl text-white leading-tight max-w-2xl">
            What We Offer
          </h2>
        </motion.div>

        <div className="relative flex flex-col gap-4 sm:gap-6 pb-12 lg:pb-20">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              custom={i}
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:sticky flex flex-col lg:flex-row items-stretch gap-6 lg:gap-12 p-5 sm:p-8 lg:p-14 rounded-2xl lg:rounded-3xl border border-[#1e1e1e] bg-[#080807] shadow-xl overflow-hidden group"
              style={{ top: `calc(120px + ${i * 24}px)` }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${service.accent}, transparent 70%)`,
                }}
                aria-hidden="true"
              />

              {/* Image, shown first on mobile so it's immediately visible */}
              <div className="order-first lg:order-none w-full lg:w-1/2 h-[180px] sm:h-[240px] lg:h-[380px] relative rounded-xl lg:rounded-2xl overflow-hidden bg-[#111] z-10">
                <motion.img
                  src={service.images.desktop}
                  srcSet={`${service.images.mobile} 600w, ${service.images.tablet} 1400w, ${service.images.desktop} 1680w`}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 50vw"
                  alt={service.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
                <div
                  className="absolute inset-0 mix-blend-multiply opacity-40 transition-opacity duration-300 group-hover:opacity-60"
                  style={{ background: service.accent }}
                  aria-hidden="true"
                />
              </div>

              {/* Text content */}
              <div className="order-last lg:order-none flex-1 flex flex-col gap-3 sm:gap-4 lg:gap-5 z-10 w-full">
                <span className="font-mono text-base sm:text-lg lg:text-xl text-[#555] tracking-wide font-bold">
                  ({service.num})
                </span>

                <h3 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-5xl text-white leading-snug">
                  {service.title}
                </h3>

                <p className="font-body text-sm sm:text-base lg:text-lg text-[#999] leading-relaxed max-w-xl">
                  {service.description}
                </p>

                <div className="mt-1 lg:mt-2">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-zinc-600 block mb-1.5 sm:mb-2">
                    Examples
                  </span>
                  <p className="font-body text-xs sm:text-sm text-[#777] leading-relaxed max-w-xl">
                    {service.examples}
                  </p>
                </div>

                <a
                  href="#contact"
                  aria-label={`Start a project about ${service.title}`}
                  className="mt-3 sm:mt-6 w-10 h-10 sm:w-14 sm:h-14 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-[#242424] rounded-md transition-colors duration-200 group/arrow flex-shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 group-hover/arrow:text-white transition-colors duration-200" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 lg:mt-8 flex flex-wrap items-center gap-6 relative z-20"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#FF5733] hover:opacity-85 transition-opacity text-white font-heading font-bold text-sm tracking-wide px-7 py-3.5 rounded-sm"
          >
            <Rocket className="w-4 h-4" />
            Start a project
          </a>
        </motion.div>
      </div>
    </section>
  );
}