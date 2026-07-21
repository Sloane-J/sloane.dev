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
      className="bg-[#fdfbf9] pt-[76px] min-h-[100dvh] flex flex-col overflow-hidden"
    >
      {/* Grid frame */}
      <div className="mx-6 lg:mx-10 grid grid-cols-1 lg:grid-cols-5 border-b border-[#fdfbf9] shrink-0">
        {/* Heading, spans 3 columns */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-3 border-r-0 lg:border-r border-[#fdfbf9] px-6 lg:px-10 py-10 lg:py-16 flex items-center"
        >
          <h1
            id="hero-heading"
            className="font-heading font-extrabold text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[1.05] text-[#0D0D0C] tracking-tight"
          >
            We build the systems your products promises,
            <br />
            <span className="text-[#FF5733] italic">but can't yet deliver.</span>
          </h1>
        </motion.div>

        {/* Empty spacer column, desktop only */}
        <div className="hidden lg:block border-r border-[#fdfbf9]" />

        {/* CTA cell, now two buttons */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-1 px-6 lg:px-10 py-8 lg:py-16 flex flex-col gap-3 items-start lg:items-center justify-center border-t lg:border-t-0 border-[#fdfbf9]"
        >
          <a
            href="/quote"
            className="group inline-flex items-center gap-2.5 sm:gap-3 lg:gap-4 bg-[#0D0D0C] hover:opacity-85 transition-opacity text-white font-heading font-bold text-sm sm:text-base lg:text-lg tracking-wide pl-5 sm:pl-6 lg:pl-8 pr-1.5 sm:pr-2 lg:pr-3 py-1.5 sm:py-2 lg:py-3 rounded-full w-full lg:w-auto justify-center"
          >
            Get a quote
            <span className="w-8 h-8 sm:w-9 sm:h-9 lg:w-12 lg:h-12 flex items-center justify-center bg-[#FF5733] rounded-full transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                aria-hidden="true"
                className="sm:w-4 sm:h-4 lg:w-5 lg:h-5"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 border border-[#0D0D0C]/20 hover:border-[#0D0D0C]/50 transition-colors text-[#0D0D0C] font-heading font-bold text-xs sm:text-sm tracking-wide px-5 sm:px-6 py-2.5 sm:py-3 rounded-full w-full lg:w-auto"
          >
            Schedule a strategy call
          </a>
        </motion.div>
      </div>

      {/* Photo block, pushed to bottom */}
      <motion.div
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="px-6 lg:px-10 flex-1 flex flex-col justify-end pb-6 lg:pb-10"
      >
        <div className="relative w-full overflow-hidden rounded-md bg-[#0D0D0C]">
          <img
            src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=2000&auto=format&fit=crop"
            alt="Close-up of code displayed on a computer screen"
            className="w-full h-[220px] sm:h-[280px] lg:h-[400px] object-cover opacity-80"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

          {/* Caption + link, stacked on mobile, side by side on larger screens, can't overlap by structure */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <p className="font-body text-xs sm:text-sm lg:text-base text-white leading-relaxed text-left max-w-md">
              <span className="font-bold">
                People first software, built to last.
              </span>
              <br />
              We do more than write code, we solve real problems. Whether
              building internal tools or customer platforms, every application
              we create is driven by the people using it.
            </p>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-[12px] tracking-[0.15em] uppercase text-[#FF5733] hover:text-white transition-colors flex-shrink-0"
            >
              View our works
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
        </div>
      </motion.div>
    </section>
  );
}