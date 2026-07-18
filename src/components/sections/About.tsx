"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Code2, Globe, Rocket, ShieldCheck } from "lucide-react";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  },
});

const features = [
  {
    icon: Code2,
    title: "Engineering Excellence",
    description:
      "We write clean, scalable, and high-performance code. From complex backend architectures to fluid frontend interfaces, we build for durability, not just for launch day.",
    size: "lg", // spans 2 cols, 2 rows
  },
  {
    icon: Globe,
    title: "Built for Reach",
    description:
      "Infrastructure designed to serve users across any timezone with minimal latency, wherever your customers actually are.",
    size: "wide", // spans 2 cols, 1 row
  },
  {
    icon: ShieldCheck,
    title: "Robust Security",
    description:
      "Security is baked in, not bolted on, from authentication to data handling, from day one.",
    size: "sm",
  },
  {
    icon: Rocket,
    title: "Launch & Scale",
    description:
      "We don't just ship, we evolve, with performance, SEO, and continuous delivery built into the plan.",
    size: "sm",
  },
];

const sizeClasses: Record<string, string> = {
  lg: "sm:col-span-2 sm:row-span-2",
  wide: "sm:col-span-2 sm:row-span-1",
  sm: "sm:col-span-1 sm:row-span-1",
};

const About = () => {
  return (
    <section id="about" className="bg-[#080807] text-white py-32 px-6 lg:px-10">
      <div className="w-full">
        {/* Header */}
        <div className="mb-16">
          <motion.span
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[#FF5733] font-mono text-sm tracking-[0.3em] uppercase block mb-6"
          >
            003 / About Our Agency
          </motion.span>
          <motion.h2
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-heading font-extrabold text-5xl lg:text-7xl leading-[1.1] tracking-tight max-w-4xl"
          >
            Building the next generation of{" "}
            <span className="text-zinc-500">digital solutions.</span>
          </motion.h2>
        </div>

        {/* Bio + CTA, full width beneath the heading */}
        <motion.div
          variants={fadeUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-8 max-w-3xl mb-24"
        >
          <p className="text-2xl lg:text-3xl font-heading leading-snug text-zinc-300">
            Sloane Dev is a software agency focused on turning complex
            business challenges into elegant, high-impact products.
          </p>
          <p className="text-lg text-zinc-500 leading-relaxed">
            We move beyond the role of a traditional dev shop. We partner
            with founders and companies to act as their technical arm,
            guiding projects from the initial discovery phase through to
            long-term scaling and maintenance.
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-white text-[#080807] font-bold text-lg px-10 py-5 rounded-full hover:bg-[#FF5733] hover:text-white transition-all duration-300"
            >
              Let's talk about your project →
            </a>
          </div>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 auto-rows-[200px] lg:auto-rows-[220px] gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={fadeUp(0.3 + i * 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`bg-[#0c0c0b] border border-[#1e1e1e] p-8 rounded-3xl hover:border-[#FF5733]/50 transition-colors duration-300 group flex flex-col ${sizeClasses[feature.size]}`}
            >
              <div className="w-14 h-14 bg-[#141414] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FF5733] transition-colors duration-300 flex-shrink-0">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-zinc-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(About);