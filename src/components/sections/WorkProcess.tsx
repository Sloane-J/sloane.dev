"use client";

import { motion } from "framer-motion";
import { memo } from "react";

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    description:
      "Understanding your goals, pain points, audience, and what sets you apart.",
    bullets: [
      "WORKFLOW AUDITS",
      "MARKET RESEARCH",
      "COMPETITOR ANALYSIS",
      "STRATEGIC PLANNING",
    ],
    accent: "#FF5733",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "02",
    title: "Design & Prototyping",
    description:
      "Setting up projects, aligning on scope and milestones, and diving into the work.",
    bullets: [
      "UI/UX DESIGN",
      "WIREFRAMING",
      "INTERACTIVE PROTOTYPING",
      "DESIGN SYSTEMS",
    ],
    accent: "#2196F3",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "03",
    title: "Develop & Integrate",
    description:
      "Sharing initial builds, gathering feedback, and refining together.",
    bullets: [
      "FRONTEND DEVELOPMENT",
      "BACKEND ARCHITECTURE",
      "API INTEGRATION",
      "QUALITY ASSURANCE",
    ],
    accent: "#E91E63",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "04",
    title: "Launch & Grow",
    description:
      "Shipping with confidence and supporting what comes next.",
    bullets: [
      "PERFORMANCE OPTIMIZATION",
      "SEO STRATEGY",
      "POST-LAUNCH SUPPORT",
      "SCALING",
    ],
    accent: "#4CAF50",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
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

function WorkProcess() {
  return (
    <section id="process" className="bg-[#080807]/95 py-16 sm:py-20 lg:py-24 px-6 lg:px-10">
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-8 sm:gap-12 lg:gap-20">
        {/* Right Column: Heading (Sticky on desktop) */}
        <div className="w-full lg:w-[35%] flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-3 sm:gap-4 lg:gap-6 lg:sticky lg:top-32"
          >
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-6xl text-white leading-tight">
              Our Work Process.
            </h2>
            <p className="font-body text-sm sm:text-base lg:text-lg text-zinc-500 leading-relaxed mt-1 sm:mt-2">
              We combine engineering precision, thoughtful design, and clear communication to ship software that performs and scales.
            </p>
          </motion.div>
        </div>

        {/* Left Column: Stacked Cards */}
        <div className="w-full lg:w-[65%] relative flex flex-col gap-4 sm:gap-6 pb-12 lg:pb-20">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              custom={i}
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="lg:sticky flex flex-col sm:flex-row items-stretch gap-4 sm:gap-8 lg:gap-12 p-5 sm:p-8 lg:p-14 rounded-2xl lg:rounded-3xl border border-[#1e1e1e] bg-[#080807] shadow-xl overflow-hidden group sm:min-h-[60vh]"
              style={{ top: `calc(120px + ${i * 24}px)` }}
            >
              {/* Background Glow on Hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${step.accent}, transparent 70%)`,
                }}
                aria-hidden="true"
              />

              {/* Image, shown first on mobile so it's visible immediately */}
              <div className="order-first sm:order-none w-full sm:w-[45%] h-[160px] sm:h-auto sm:min-h-full relative rounded-lg sm:rounded-sm overflow-hidden bg-[#111] z-10">
                <motion.img
                  src={step.image}
                  alt={step.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
                <div
                  className="absolute inset-0 mix-blend-multiply opacity-50 transition-opacity duration-300 group-hover:opacity-70"
                  style={{ background: step.accent }}
                  aria-hidden="true"
                />
              </div>

              {/* Text & Bullets */}
              <div className="order-last sm:order-none flex-1 flex flex-col justify-center gap-3 sm:gap-6 z-10 w-full">
                <span className="font-mono text-base sm:text-2xl lg:text-3xl text-[#555] tracking-wide font-bold">
                  ({step.num})
                </span>
                <div>
                  <h3 className="font-heading font-extrabold text-xl sm:text-3xl lg:text-5xl text-white leading-snug mb-2 sm:mb-4">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm sm:text-lg lg:text-xl text-[#999] leading-relaxed max-w-lg">
                    {step.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 sm:gap-3 mt-2 sm:mt-4">
                  {step.bullets.map((bullet) => (
                    <span
                      key={bullet}
                      className="font-mono text-[9px] sm:text-[11px] lg:text-xs uppercase tracking-wider text-zinc-400 bg-white/[0.03] border border-white/10 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-md"
                    >
                      {bullet}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(WorkProcess);