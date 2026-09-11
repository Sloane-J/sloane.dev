"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { memo, useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    description:
      "Understanding your goals, pain points, audience, and what sets you apart in the digital landscape.",
    bullets: [
      "WORKFLOW AUDITS",
      "MARKET RESEARCH",
      "COMPETITOR ANALYSIS",
      "STRATEGIC PLANNING",
    ],
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "02",
    title: "Design & Prototyping",
    description:
      "Setting up projects, aligning on scope and milestones, and crafting intuitive interactive systems.",
    bullets: [
      "UI/UX DESIGN",
      "WIREFRAMING",
      "INTERACTIVE PROTOTYPING",
      "DESIGN SYSTEMS",
    ],
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "03",
    title: "Develop & Integrate",
    description:
      "Engineering clean code bases, integrating APIs, and ensuring scalability from day one.",
    bullets: [
      "FRONTEND DEVELOPMENT",
      "BACKEND ARCHITECTURE",
      "API INTEGRATION",
      "QUALITY ASSURANCE",
    ],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    num: "04",
    title: "Launch & Grow",
    description:
      "Shipping with confidence, monitoring core web performance, and supporting continuous evolution.",
    bullets: [
      "PERFORMANCE OPTIMIZATION",
      "SEO STRATEGY",
      "POST-LAUNCH SUPPORT",
      "SCALING",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
];

interface ProcessCardProps {
  step: (typeof steps)[0];
  total: number;
}

const ProcessCard = ({ step, total }: ProcessCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Entry from Left (-80% -> 0%) -> Hold at center -> Exit to Right (0% -> 80%)
  const x = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    ["-80%", "0%", "0%", "80%"]
  );

  // Smooth Opacity Phase
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [0, 1, 1, 0]
  );

  // Subtle Scale Phase to add depth
  const scale = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    [0.94, 1, 1, 0.94]
  );

  // Dynamic Motion Blur during movement transitions
  const filter = useTransform(
    scrollYProgress,
    [0, 0.38, 0.42, 0.58, 0.62, 1],
    [
      "blur(12px)",
      "blur(1px)",
      "blur(0px)",
      "blur(0px)",
      "blur(1px)",
      "blur(12px)",
    ]
  );

  return (
    <div
      ref={containerRef}
      className="h-[65vh] md:h-[70vh] sticky top-24 md:top-28 flex items-center justify-center py-4"
    >
      <motion.div
        style={{ x, opacity, scale, filter }}
        className="w-full max-w-2xl p-4 md:p-6 lg:p-7 relative overflow-hidden backdrop-blur-xl transition-shadow duration-300"
      >
        <div className="flex flex-col gap-4 md:gap-5 relative z-10">
          {/* Header row */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-xs font-normal text-zinc-500 tracking-wider">
              PHASE ({step.num} / 0{total})
            </span>
          </div>

          {/* 16:9 Widescreen Image (Sharp Edges / No Rounded Corners) */}
          <div className="w-full aspect-[16/9] relative overflow-hidden bg-zinc-900 border border-white/10 rounded-md">
            <img
              src={step.image}
              alt={step.title}
              className="w-full h-full object-cover rounded-none"
              loading="lazy"
            />
          </div>

          {/* Card Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start pt-1">
            <div className="md:col-span-7 space-y-1.5">
              <h3 className="font-heading font-normal text-lg md:text-xl lg:text-2xl text-white tracking-tight">
                {step.title}
              </h3>
              <p className="font-body font-normal text-xs md:text-sm text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>

            {/* Bullets */}
            <div className="md:col-span-5 flex flex-wrap gap-1.5 md:justify-end">
              {step.bullets.map((bullet) => (
                <span
                  key={bullet}
                  className="font-mono text-[9px] md:text-[10px] font-normal text-zinc-300 bg-white/5 border border-white/10 px-2 py-1 rounded-sm"
                >
                  {bullet}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

function WorkProcess() {
  return (
    <section
      id="process"
      className="bg-[#080807] text-white py-16 md:py-24 px-4 sm:px-6 lg:px-10 relative overflow-x-hidden"
    >
      {/* Section Heading */}
      <div className="max-w-2xl mx-auto text-center mb-10 md:mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2.5 block font-normal">
          Workflow Architecture
        </span>
        <h2 className="font-heading font-normal text-2xl md:text-3xl lg:text-4xl text-white leading-tight">
          Our Process
        </h2>
        <p className="font-body font-normal text-xs md:text-sm text-zinc-400 leading-relaxed mt-3 max-w-lg mx-auto">
          We combine engineering precision, thoughtful design, and clear
          communication to ship software that performs and scales.
        </p>
      </div>

      {/* Cards Scroll Track */}
      <div className="max-w-3xl mx-auto relative">
        {steps.map((step, i) => (
          <ProcessCard key={step.num} step={step} total={steps.length} />
        ))}
      </div>
    </section>
  );
}

export default memo(WorkProcess);