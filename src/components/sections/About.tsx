"use client";

import { motion } from "framer-motion";
import { Code2, Globe, Rocket, ShieldCheck } from "lucide-react";
import { memo } from "react";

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
    size: "lg",
  },
  {
    icon: Rocket,
    title: "Launch & Scale",
    description:
      "We don't just ship, we evolve, with performance, SEO, and continuous delivery built into the plan.",
    size: "sm",
  },
  {
    icon: ShieldCheck,
    title: "Robust Security",
    description:
      "Security is baked in, not bolted on, from authentication to data handling, from day one.",
    size: "sm",
  },
  {
    icon: Globe,
    title: "Built for Reach",
    description:
      "Infrastructure designed to serve users across any timezone with minimal latency, wherever your customers actually are.",
    size: "wide",
  },
];

// Desktop-only bento spans, on a 4-column grid the math actually works:
// lg tile (2x2) + two sm tiles (1x1 each) + wide tile (2x1) = fills exactly 8 cells
const sizeClasses: Record<string, string> = {
  lg: "lg:col-span-2 lg:row-span-2",
  wide: "lg:col-span-2 lg:row-span-1",
  sm: "lg:col-span-1 lg:row-span-1",
};

const About = () => {
  return (
    <section id="about" className="bg-[#080807] text-white py-16 sm:py-24 lg:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-10 sm:mb-16 lg:mb-20">
          <motion.h2
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-7xl leading-[1.1] tracking-tight max-w-4xl"
          >
            Building the next generation of{" "}
            <span className="text-[#FF5733]">digital solutions.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-24 mb-12 sm:mb-16 lg:mb-24">
          {/* Bio */}
          <motion.div
            variants={fadeUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-4 sm:gap-6 lg:gap-8"
          >
            <p className="text-lg sm:text-2xl lg:text-3xl font-heading leading-snug text-zinc-300">
              Sloane Dev is a software agency focused on turning complex
              business challenges into elegant, high-impact products.
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-zinc-500 leading-relaxed">
              We partner with businesses owners, NGOs, founders and companies
              to act as their technical arm, guiding projects from discovery
              through to long-term scaling.
            </p>
            <div className="pt-1 sm:pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-white text-[#080807] font-bold text-sm sm:text-base lg:text-lg px-6 sm:px-8 lg:px-10 py-3.5 sm:py-4 lg:py-5 rounded-md hover:bg-[#FF5733] hover:text-white transition-all duration-300"
              >
                Let's talk about your project
              </a>
            </div>
          </motion.div>

          {/* Feature grid, plain stack below lg, bento at lg+ */}
          <div className="lg:col-span-7 grid grid-cols-1 lg:grid-cols-4 auto-rows-auto lg:auto-rows-[240px] gap-4 sm:gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeUp(0.3 + i * 0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`bg-[#0c0c0b] border border-[#1e1e1e] p-6 sm:p-7 lg:p-8 rounded-2xl lg:rounded-3xl hover:border-[#FF5733]/50 transition-colors duration-300 group flex flex-col justify-between ${sizeClasses[feature.size]}`}
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-[#141414] rounded-xl lg:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 group-hover:bg-[#FF5733] transition-colors duration-300 flex-shrink-0">
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 sm:mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-500 leading-relaxed text-sm lg:text-base">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(About);