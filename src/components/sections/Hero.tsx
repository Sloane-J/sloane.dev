"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = useMemo(
    () => ({
      hidden: { opacity: 0, y: 16 },
      visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
          duration: shouldReduceMotion ? 0 : 0.5,
          delay: shouldReduceMotion ? 0 : i * 0.08,
          ease: "easeOut",
        },
      }),
    }),
    [shouldReduceMotion],
  );

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-[#F4F2ED] pt-[76px]"
    >
      {/* Grid frame */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 border-b border-[#E4E0D8]">
        {/* Heading, spans 3 columns */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-3 border-r-0 lg:border-r border-[#E4E0D8] px-6 lg:px-10 py-16 lg:py-24 flex items-center"
        >
          <h1
            id="hero-heading"
            className="font-heading font-extrabold text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[1.05] text-[#0D0D0C] tracking-tight"
          >
            A full stack
            <br />
            <span className="text-[#B45309]">software studio.</span>
          </h1>
        </motion.div>

        {/* Empty spacer column, desktop only, matches reference's open grid cell */}
        <div className="hidden lg:block border-r border-[#E4E0D8]" />

        {/* CTA cell */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-1 px-6 lg:px-10 py-10 lg:py-24 flex items-center justify-start lg:justify-center border-t lg:border-t-0 border-[#E4E0D8]"
        >
          <a
            href="/quote"
            className="group inline-flex items-center gap-3 bg-[#0D0D0C] hover:opacity-85 transition-opacity text-white font-heading font-bold text-sm tracking-wide pl-6 pr-2 py-2 rounded-full"
          >
            Get a quote
            <span className="w-8 h-8 flex items-center justify-center bg-[#B45309] rounded-full transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </span>
          </a>
        </motion.div>
      </div>

      {/* Photo block */}
      <motion.div
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-14"
      >
        <div className="relative w-full h-[420px] lg:h-[560px] overflow-hidden rounded-md bg-[#0D0D0C]">
          <img
            src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=2000&auto=format&fit=crop"
            alt="Close-up of code displayed on a computer screen"
            className="w-full h-full object-cover opacity-80"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

          <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 max-w-md">
            <p className="font-body text-sm lg:text-base text-white/90 leading-relaxed">
              We design and build full stack software, from storefronts and
              dashboards to internal tools, engineered to grow with your
              business.
            </p>
          </div>

          <a
            href="#projects"
            className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10 inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.15em] uppercase text-white/80 hover:text-white transition-colors"
          >
            View our work
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </motion.div>
    </section>
  );
}