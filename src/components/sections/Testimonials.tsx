"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { memo, useEffect, useMemo, useState } from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart",
    content:
      "They delivered our project on time and exceeded expectations. The attention to detail and innovative solutions were beyond what we imagined possible.",
    image: "/images/samuel-dorkey-logo.png",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Global Marketing Solutions",
    content:
      "Exceptional attention to detail and creative solutions. Their understanding of our brand and market positioning led to outstanding results.",
    image: "/images/samuel-dorkey-logo.png",
  },
  {
    name: "Emma Davis",
    role: "Product Manager",
    company: "Tech Innovations Ltd",
    content:
      "Outstanding work on our web application. The ability to translate requirements into a functional, beautiful product was remarkable.",
    image: "/images/samuel-dorkey-logo.png",
  },
];

const cardVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
    filter: "blur(6px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: [0.25, 1, 0.5, 1],
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -40 : 40,
    opacity: 0,
    filter: "blur(6px)",
    transition: {
      duration: 0.35,
      ease: [0.7, 0, 0.84, 0],
    },
  }),
};

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const nextIndex = (activeIndex + 1) % testimonials.length;
    const prevIndex =
      (activeIndex - 1 + testimonials.length) % testimonials.length;
    const preloadImage = (src: string) => {
      const img = new Image();
      img.src = src;
    };
    preloadImage(testimonials[nextIndex].image);
    preloadImage(testimonials[prevIndex].image);
  }, [activeIndex]);

  const navigate = (dir: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setDirection(dir);
    setActiveIndex(
      (prev) => (prev + dir + testimonials.length) % testimonials.length
    );
    setTimeout(() => setIsTransitioning(false), 450);
  };

  const goTo = (index: number) => {
    if (isTransitioning || index === activeIndex) return;
    setIsTransitioning(true);
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
    setTimeout(() => setIsTransitioning(false), 450);
  };

  const current = useMemo(() => testimonials[activeIndex], [activeIndex]);

  return (
    <section
      id="testimonials"
      className="bg-[#080807] w-full text-white py-12 sm:py-16 lg:py-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Modern Compact Container Card */}
        <div className="bg-[#0e0e0d] rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden backdrop-blur-xl shadow-2xl">
          {/* Subtle Ambient Glow */}
          <motion.div
            animate={{
              x: [0, -30, 20, 0],
              y: [0, 20, -20, 0],
              scale: [1, 1.15, 0.95, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-0 right-0 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"
          />

          {/* Top Bar / Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 sm:mb-8 relative z-10">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-normal">
              TESTIMONIALS
            </span>
            <div className="flex items-center gap-3 font-mono text-xs font-normal text-zinc-500">
              <span className="text-white">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="w-4 h-[1px] bg-white/20" />
              <span>{String(testimonials.length).padStart(2, "0")}</span>
            </div>
          </div>

          {/* Main Card Content */}
          <div className="min-h-[220px] sm:min-h-[200px] relative z-10 flex flex-col justify-between">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center"
              >
                {/* Image Section (Clean, Small Aspect Box) */}
                <div className="sm:col-span-4 lg:col-span-3">
                  <div className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 relative overflow-hidden rounded-md border border-white/10 bg-zinc-900 mx-auto sm:mx-0">
                    <img
                      src={current.image}
                      alt={current.name}
                      className="w-full h-full object-cover rounded-none"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/400x400/111111/ffffff?text=Avatar";
                      }}
                    />
                  </div>
                </div>

                {/* Content Section (Normal Text Sizing) */}
                <div className="sm:col-span-8 lg:col-span-9 space-y-4 text-center sm:text-left">
                  <div className="relative">
                    <Quote className="w-5 h-5 text-zinc-600 mb-2 inline-block sm:hidden" />
                    <p className="font-body font-normal text-sm sm:text-base text-zinc-300 leading-relaxed">
                      &ldquo;{current.content}&rdquo;
                    </p>
                  </div>

                  <div className="pt-2">
                    <h4 className="font-heading font-normal text-base sm:text-lg text-white">
                      {current.name}
                    </h4>
                    <p className="font-mono text-xs font-normal text-zinc-400 mt-0.5">
                      {current.role}{" "}
                      <span className="text-zinc-600 mx-1.5">•</span>{" "}
                      {current.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-6 sm:mt-8 relative z-10">
            {/* Step Indicators */}
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => goTo(i)}
                  disabled={isTransitioning}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1 transition-all duration-300 rounded-full ${
                    i === activeIndex
                      ? "w-6 bg-white"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate(-1)}
                disabled={isTransitioning}
                aria-label="Previous testimonial"
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-sm border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors duration-200 disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => navigate(1)}
                disabled={isTransitioning}
                aria-label="Next testimonial"
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-sm border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors duration-200 disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Testimonials);