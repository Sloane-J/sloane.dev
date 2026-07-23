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
    title: "Full Stack Engineering",
    description:
      "We build production ready web applications, storefronts, POS systems, and admin dashboards. Clean code, scalable architecture, built to last beyond launch day.",
    size: "lg",
  },
  {
    icon: Rocket,
    title: "Performance First",
    description:
      "Every project ships with performance, SEO, and fast load times built into the core. No bloated templates, no unnecessary dependencies.",
    size: "sm",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Default",
    description:
      "Authentication, payment integration, data handling. Security is never an afterthought. It is part of the architecture from the first commit.",
    size: "sm",
  },
  {
    icon: Globe,
    title: "Built for Real Users",
    description:
      "Every application we create is driven by the people using it. Internal tools, customer platforms, booking engines. If it runs your business online, we build it.",
    size: "wide",
  },
];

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
            We build the systems your business promises,{" "}
            <span className="text-[#FF5733]">but can't yet deliver.</span>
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
              Sloane Dev is a web development agency focused on turning complex business needs into high performing, production ready applications.
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-zinc-500 leading-relaxed">
              We partner with small and medium businesses, startups, and organisations to build websites, storefronts, point of sale systems, admin dashboards, and internal tools. Every project is treated as our own. We take on fewer clients so we can give each one the attention it deserves. From the first conversation to the final deployment, we stay close to the problem and ship solutions that actually work.
            </p>
            <div className="pt-1 sm:pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-white text-[#080807] font-bold text-sm sm:text-base lg:text-lg px-6 sm:px-8 lg:px-10 py-3.5 sm:py-4 lg:py-5 rounded-md hover:bg-[#FF5733] hover:text-white transition-all duration-300"
              >
                Start a project
              </a>
            </div>
          </motion.div>

          {/* Feature grid */}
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