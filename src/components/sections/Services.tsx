"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Rocket } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Frontend Engineering",
    description:
      "Marketing sites, landing pages, and interactive interfaces built with performance, accessibility, and maintainability at the core.",
    accent: "#FF5733",
  },
  {
    num: "02",
    title: "Fullstack Development",
    description:
      "End-to-end applications connecting polished frontends to robust backends, databases, and third-party integrations.",
    accent: "#2196F3",
  },
  {
    num: "03",
    title: "SaaS & Product Engineering",
    description:
      "Multi-tenant products with authentication, billing, and onboarding, taken from a working MVP to a real V1.",
    accent: "#E91E63",
  },
  {
    num: "04",
    title: "Deployment, SEO & Ongoing Support",
    description:
      "Launch infrastructure, technical SEO, and continued upkeep, so what we ship keeps performing after handover.",
    accent: "#4CAF50",
  },
];

const IMAGE_SRC =
  "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop";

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

        {/* Rows */}
        <div className="border-t border-[#1e1e1e]">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              custom={i}
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="group grid grid-cols-1 lg:grid-cols-[100px_1fr_280px_1fr_60px] items-center gap-4 lg:gap-8 py-8 lg:py-10 border-b border-[#1e1e1e] hover:bg-white/[0.02] transition-colors duration-200"
            >
              {/* Number */}
              <span className="font-mono text-sm text-[#555] tracking-wide">
                ({service.num})
              </span>

              {/* Title */}
              <div>
                <span className="font-mono text-[12px] uppercase tracking-[0.15em] text-zinc-500 block mb-1">
                  {service.title}
                </span>
                <h3 className="font-heading font-extrabold text-2xl lg:text-3xl text-white leading-snug">
                  {service.title}
                </h3>
              </div>

              {/* Image */}
              <div className="relative w-full h-[140px] lg:h-[100px] rounded-md overflow-hidden bg-[#111]">
                <motion.img
                  src={IMAGE_SRC}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
                <div
                  className="absolute inset-0 mix-blend-multiply opacity-40"
                  style={{ background: service.accent }}
                  aria-hidden="true"
                />
              </div>

              {/* Description */}
              <p className="font-body text-sm text-[#999] leading-relaxed">
                {service.description}
              </p>

              {/* Arrow */}
              <a
                href="#contact"
                aria-label={`Start a project about ${service.title}`}
                className="justify-self-start lg:justify-self-center"
              >
                <motion.span
                  whileHover={{ rotate: 45 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="w-11 h-11 flex items-center justify-center bg-white/5 group-hover:bg-white/10 border border-[#242424] rounded-full transition-colors duration-200"
                >
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors duration-200" />
                </motion.span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center gap-6"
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