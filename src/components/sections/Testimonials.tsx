"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useState } from "react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart",
    content:
      "Samuel delivered our platform on time and exceeded expectations. His attention to detail and clean engineering turned a complex brief into an effortless product.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Global Marketing Solutions",
    content:
      "Exceptional craft and communication from start to finish. His understanding of performance, UX, and our brand led to measurable results right after launch.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Emma Davis",
    role: "Product Manager",
    company: "Tech Innovations Ltd",
    content:
      "Outstanding work on our web application. His ability to translate product requirements into fast, scalable, production-grade code was remarkable.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const WordReveal = ({
  text,
  reduced,
}: {
  text: string;
  reduced: boolean | null;
}) => {
  const words = useMemo(() => text.split(" "), [text]);

  if (reduced) {
    return <span>&ldquo;{text}&rdquo;</span>;
  }

  return (
    <span className="inline">
      <span className="inline-block overflow-hidden align-bottom">
        <motion.span
          className="inline-block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.38, ease: EASE }}
        >
          &ldquo;
        </motion.span>
      </span>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="mr-[0.28em] inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-60%", opacity: 0 }}
            transition={{
              duration: 0.42,
              delay: Math.min(idx * 0.018, 0.35),
              ease: EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
      <span className="inline-block overflow-hidden align-bottom">
        <motion.span
          className="inline-block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{
            duration: 0.42,
            delay: Math.min(words.length * 0.018, 0.35),
            ease: EASE,
          }}
        >
          &rdquo;
        </motion.span>
      </span>
    </span>
  );
};

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const nextIndex = (activeIndex + 1) % testimonials.length;
    const prevIndex =
      (activeIndex - 1 + testimonials.length) % testimonials.length;

    [testimonials[nextIndex].image, testimonials[prevIndex].image].forEach(
      (src) => {
        const img = new Image();
        img.src = src;
      }
    );
  }, [activeIndex]);

  const navigate = useCallback((dir: number) => {
    setActiveIndex(
      (prev) => (prev + dir + testimonials.length) % testimonials.length
    );
  }, []);

  const current = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative bg-[rgb(var(--background))] px-6 py-20 sm:py-28 lg:px-10"
    >
      <div className="mx-auto w-full max-w-[1316px]">

        {/* Editorial Quote Card */}
        <div className="rounded-xs bg-inherit p-6 sm:p-10 lg:p-14">
          <div className="flex min-h-[260px] flex-col justify-between gap-10 sm:min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="font-heading max-w-4xl text-xl font-semibold leading-snug text-[rgb(var(--foreground))] sm:text-2xl lg:text-3xl"
              >
                <WordReveal text={current.content} reduced={reduced} />
              </motion.blockquote>
            </AnimatePresence>

            {/* Footer: Author & Controls */}
            <div className="flex flex-col justify-between gap-6 border-t border-[rgb(var(--border))] pt-6 sm:flex-row sm:items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex items-center gap-4"
                >
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[rgb(var(--border))] ring-1 ring-[rgb(var(--border))]">
                    <img
                      src={current.image}
                      alt={current.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover grayscale"
                    />
                  </div>

                  <div>
                    <p className="font-heading text-base font-semibold text-[rgb(var(--foreground))] sm:text-lg">
                      {current.name}
                    </p>
                    <p className="font-body text-xs text-[rgb(var(--muted))] sm:text-sm">
                      {current.role}, {current.company}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="flex items-center justify-between gap-6 sm:justify-end">
                <div className="flex items-center gap-1.5">
                  {testimonials.map((item, i) => (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => setActiveIndex(i)}
                      aria-label={`View testimonial from ${item.name}`}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? "w-7 bg-[rgb(var(--foreground))]"
                          : "w-2 bg-[rgb(var(--border))] hover:bg-[rgb(var(--muted))]"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--background))] text-[rgb(var(--foreground))] transition-colors duration-200 hover:bg-[rgb(var(--foreground))] hover:text-[rgb(var(--background))]"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(1)}
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--background))] text-[rgb(var(--foreground))] transition-colors duration-200 hover:bg-[rgb(var(--foreground))] hover:text-[rgb(var(--background))]"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Testimonials);