"use client";

import { memo, useState, useMemo, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
    <section id="testimonials" className="bg-[#080807] w-full text-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Header matched to Projects design */}
        <div className="flex items-center justify-between border-b border-[#1a1a1a] pb-6 mb-16 lg:mb-24">
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-[#FF5733]">
            004 / Testimonials
          </span>
          <div className="flex items-center gap-4 font-mono text-sm tracking-[0.2em]">
            <span className="text-white">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="w-8 h-[1px] bg-[#1a1a1a]"></span>
            <span className="text-zinc-600">
              {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Main Editorial Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Typography & Quote */}
          <div className="lg:col-span-7 relative flex flex-col justify-center min-h-[350px] lg:min-h-[450px]">
            {/* Massive background quote mark */}
            <div className="absolute -top-16 -left-8 lg:-left-12 opacity-5 font-syne font-extrabold text-[12rem] lg:text-[18rem] leading-none pointer-events-none select-none text-white">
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
                <p className="font-syne font-bold text-3xl lg:text-5xl leading-[1.2] tracking-tight text-white mb-10 lg:mb-16">
                  {current.content}
                </p>

                <div className="flex flex-col gap-2">
                  <span className="font-syne font-bold text-xl lg:text-2xl text-white">
                    {current.name}
                  </span>
                  <span className="font-mono text-xs tracking-[0.15em] uppercase text-[#FF5733]">
                    {current.role} <span className="text-zinc-600 mx-2">|</span> {current.company}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Image Hero & Controls */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            <div className="relative w-full h-[400px] lg:h-[550px] overflow-hidden rounded-2xl bg-[#141414] border border-[#1a1a1a]">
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

            {/* Navigation Controls */}
            <div className="flex items-center justify-between w-full">
              {/* Dot indicators */}
              <div className="flex gap-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    disabled={isTransitioning}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "w-8 bg-[#FF5733]"
                        : "w-2 bg-zinc-700 hover:bg-zinc-500"
                    }`}
                  />
                ))}
              </div>

              {/* Arrow Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => navigate(-1)}
                  disabled={isTransitioning}
                  aria-label="Previous testimonial"
                  className="w-12 h-12 flex items-center justify-center rounded-full border border-[#2a2a2a] hover:border-zinc-500 hover:bg-[#111] text-zinc-400 hover:text-white transition-all duration-300 disabled:opacity-50"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => navigate(1)}
                  disabled={isTransitioning}
                  aria-label="Next testimonial"
                  className="w-12 h-12 flex items-center justify-center rounded-full border border-[#2a2a2a] hover:border-zinc-500 hover:bg-[#111] text-zinc-400 hover:text-white transition-all duration-300 disabled:opacity-50"
                >
                  <ChevronRight size={18} />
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