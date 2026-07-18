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
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "02",
    title: "WordPress Development",
    description:
      "Custom WordPress sites, theme development, and plugin integrations built for easy content management without sacrificing performance or design.",
    examples: "Custom themes, WooCommerce stores, plugin development, headless WordPress, site migrations.",
    accent: "#21759B",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "03",
    title: "Website Redesigns & Overhauls",
    description:
      "Taking outdated, slow, or clunky websites and rebuilding them with modern frameworks, clean UI, and better performance without losing existing SEO equity.",
    examples: "Legacy site migrations, framework upgrades, UI/UX modernizations, performance overhauls.",
    accent: "#FF9800",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "04",
    title: "Fullstack & Product Engineering",
    description:
      "End-to-end applications connecting polished frontends to robust backends, databases, and APIs. From MVPs to multi-tenant SaaS platforms with authentication, billing, and onboarding.",
    examples: "SaaS platforms, client portals, booking systems, API-driven applications.",
    accent: "#2196F3",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "05",
    title: "Systems & Tooling",
    description:
      "CLI tools, desktop applications, automation scripts, and developer utilities built with Go. Fast, portable, and designed to run reliably across environments.",
    examples: "Terminal-based tools, cross-platform desktop apps, build scripts, internal dev tooling.",
    accent: "#E91E63",
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "06",
    title: "Deployment, SEO & Ongoing Support",
    description:
      "Launch infrastructure, technical SEO, and continued upkeep, so what we ship keeps performing after handover.",
    examples: "CI/CD pipelines, hosting setup, Core Web Vitals optimization, maintenance retainers.",
    accent: "#4CAF50",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
  },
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
      className="min-h-screen flex flex-col justify-center bg-[#080807]/95 py-20 px-6 lg:px-10"
    >
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <p className="text-[12px] uppercase tracking-[0.2em] text-[#FF5733] opacity-80 mb-4 font-mono">
            What we offer
          </p>
          <h2 className="font-heading font-extrabold text-3xl lg:text-5xl text-white leading-tight max-w-2xl">
            Services.
          </h2>
        </motion.div>

        <div className="relative flex flex-col gap-6 pb-20">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              custom={i}
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="sticky flex flex-col lg:flex-row items-center gap-8 lg:gap-12 p-8 lg:p-14 rounded-3xl border border-[#1e1e1e] bg-[#0c0c0b] shadow-xl overflow-hidden group"
              style={{ top: `calc(120px + ${i * 24}px)` }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${service.accent}, transparent 70%)`,
                }}
                aria-hidden="true"
              />

              <div className="flex-1 flex flex-col gap-5 z-10 w-full">
                <span className="font-mono text-xl text-[#555] tracking-wide font-bold">
                  ({service.num})
                </span>
                <div>
                  <span className="font-mono text-[12px] uppercase tracking-[0.15em] text-zinc-500 block mb-2">
                    {service.title}
                  </span>
                  <h3 className="font-heading font-extrabold text-3xl lg:text-5xl text-white leading-snug">
                    {service.title}
                  </h3>
                </div>
                <p className="font-body text-base lg:text-lg text-[#999] leading-relaxed max-w-xl">
                  {service.description}
                </p>
                <div className="mt-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-600 block mb-2">
                    Examples
                  </span>
                  <p className="font-body text-sm text-[#777] leading-relaxed max-w-xl">
                    {service.examples}
                  </p>
                </div>
                <a
                  href="#contact"
                  aria-label={`Start a project about ${service.title}`}
                  className="mt-6 w-14 h-14 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-[#242424] rounded-full transition-colors duration-200 group/arrow"
                >
                  <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover/arrow:text-white transition-colors duration-200" />
                </a>
              </div>

              <div className="w-full lg:w-1/2 h-[280px] lg:h-[380px] relative rounded-2xl overflow-hidden bg-[#111] z-10">
                <motion.img
                  src={service.image}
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
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center gap-6 relative z-20"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#FF5733] hover:opacity-85 transition-opacity text-white font-heading font-bold text-sm tracking-wide px-7 py-3.5 rounded-sm"
          >
            <Rocket className="w-4 h-4" />
            Start a project
          </a>
          <span className="font-mono text-[12px] tracking-widest text-zinc-400">
            Available for new projects
          </span>
        </motion.div>
      </div>
    </section>
  );
}