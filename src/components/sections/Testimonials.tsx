"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
      (prev) => (prev + dir + testimonials.length) % testimonials.length,
    );
    setTimeout(() => setIsTransitioning(false), 400);
  };

  const goTo = (index: number) => {
    if (isTransitioning || index === activeIndex) return;
    setIsTransitioning(true);
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
    setTimeout(() => setIsTransitioning(false), 400);
  };

  const current = useMemo(() => testimonials[activeIndex], [activeIndex]);

  return (
    <section id="testimonials" className="bg-[#080807] w-full text-white py-14 sm:py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1a1a1a] pb-4 sm:pb-6 mb-10 sm:mb-16 lg:mb-24">
          <span className="font-mono text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[#FF5733]">
            Client Testimonials
          </span>
          <div className="flex items-center gap-2 sm:gap-4 font-mono text-xs sm:text-sm tracking-[0.2em]">
            <span className="text-white">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="w-5 sm:w-8 h-[1px] bg-[#1a1a1a]" />
            <span className="text-zinc-600">
              {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-20 items-center">
          {/* Left, quote */}
          <div className="lg:col-span-7 relative flex flex-col justify-center min-h-[220px] sm:min-h-[300px] lg:min-h-[450px]">
            <div className="absolute -top-6 sm:-top-10 lg:-top-16 -left-2 sm:-left-6 lg:-left-12 opacity-5 font-syne font-extrabold text-[6rem] sm:text-[9rem] lg:text-[18rem] leading-none pointer-events-none select-none text-white">
              &ldquo;
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative z-10 flex flex-col"
              >
                <p className="font-syne font-bold text-xl sm:text-3xl lg:text-5xl leading-[1.3] sm:leading-[1.2] tracking-tight text-white mb-5 sm:mb-10 lg:mb-16">
                  {current.content}
                </p>

                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <span className="font-syne font-bold text-base sm:text-xl lg:text-2xl text-white">
                    {current.name}
                  </span>
                  <span className="font-mono text-[10px] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] uppercase text-[#FF5733]">
                    {current.role} <span className="text-zinc-600 mx-1.5 sm:mx-2">|</span> {current.company}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right, image + controls */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-6 lg:gap-8">
            <div className="relative w-full h-[220px] sm:h-[320px] lg:h-[550px] overflow-hidden rounded-xl lg:rounded-2xl bg-[#141414] border border-[#1a1a1a]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  src={current.image}
                  alt={current.name}
                  initial={{ opacity: 0, x: direction * 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -30 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/600x800/111111/333333?text=Photo";
                  }}
                />
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between w-full">
              <div className="flex gap-2 sm:gap-3">
                {testimonials.map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => goTo(i)}
                    disabled={isTransitioning}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "w-6 sm:w-8 bg-[#FF5733]"
                        : "w-1.5 sm:w-2 bg-zinc-700 hover:bg-zinc-500"
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-2 sm:gap-3">
                <button
                   type="button"
                  onClick={() => navigate(-1)}
                  disabled={isTransitioning}
                  aria-label="Previous testimonial"
                  className="w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-[#2a2a2a] hover:border-zinc-500 hover:bg-[#111] text-zinc-400 hover:text-white transition-all duration-300 disabled:opacity-50"
                >
                  <ChevronLeft size={16} className="sm:hidden" />
                  <ChevronLeft size={18} className="hidden sm:block" />
                </button>
                <button
                   type="button"
                  onClick={() => navigate(1)}
                  disabled={isTransitioning}
                  aria-label="Next testimonial"
                  className="w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-[#2a2a2a] hover:border-zinc-500 hover:bg-[#111] text-zinc-400 hover:text-white transition-all duration-300 disabled:opacity-50"
                >
                  <ChevronRight size={16} className="sm:hidden" />
                  <ChevronRight size={18} className="hidden sm:block" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Testimonials);