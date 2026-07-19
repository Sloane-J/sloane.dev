"use client";

import { memo } from "react";
import { motion } from "framer-motion";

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
    <section id="process" className="bg-[#080807]/95 py-24 px-6 lg:px-10">
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-12 lg:gap-20">
        {/* Right Column: Heading (Sticky) */}
        <div className="w-full lg:w-[35%] flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6 lg:sticky lg:top-32"
          >
            <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#FF5733]">
              009 / HOW WE WORK
            </span>
            <h2 className="font-heading font-extrabold text-5xl lg:text-6xl text-white leading-tight">
              Work Process.
            </h2>
            <p className="font-body text-lg text-zinc-500 leading-relaxed mt-2">
              We combine engineering precision, thoughtful design, and clear communication to ship software that performs and scales.
            </p>
          </motion.div>
        </div>

        {/* Left Column: Stacked Cards */}
        <div className="w-full lg:w-[65%] relative flex flex-col gap-6 pb-20">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              custom={i}
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className=														"sticky flex flex-col sm:flex-row items-stretch gap-8 lg:gap-12 p-8 lg:p-14 rounded-3xl border border-[#1e1e1e] bg-[#080807] shadow-xl overflow-hidden group min-h-[60vh]"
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

              {/* Text & Bullets */}
              <div className="flex-1 flex flex-col justify-center gap-6 z-10 w-full">
                <span className="font-mono text-2xl lg:text-3xl text-[#555] tracking-wide font-bold">
                  ({step.num})
                </span>
                <div>
                  <h3 className="font-heading font-extrabold text-3xl lg:text-5xl text-white leading-snug mb-4">
                    {step.title}
                  </h3>
                  <p className="font-body text-lg lg:text-xl text-[#999] leading-relaxed max-w-lg">
                    {step.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 mt-4">
                  {step.bullets.map((bullet) => (
                    <span
                      key={bullet}
                      className="font-mono text-[11px] lg:text-xs uppercase tracking-wider text-zinc-400 bg-white/[0.03] border border-white/10 px-4 py-2 rounded-md"
                    >
                      {bullet}
                    </span>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className="w-full sm:w-[45%] min-h-[280px] sm:min-h-full relative rounded-sm overflow-hidden bg-[#111] z-10">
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(WorkProcess);