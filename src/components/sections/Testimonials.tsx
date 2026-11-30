"use client";

import { memo } from "react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
  // Static class strings so Tailwind can see them
  tilt: string;
  offset: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart",
    content:
      "Samuel delivered our platform on time and exceeded expectations. His attention to detail turned a complex brief into an effortless product.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    tilt: "lg:-rotate-1",
    offset: "",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Global Marketing Solutions",
    content:
      "Exceptional craft and communication from start to finish. His understanding of performance and UX led to measurable results right after launch.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    tilt: "lg:rotate-1",
    offset: "lg:mt-6",
  },
  {
    name: "Emma Davis",
    role: "Product Manager",
    company: "Tech Innovations Ltd",
    content:
      "Outstanding work on our web application. He turned our product requirements into fast, scalable, production-grade code.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    tilt: "lg:-rotate-1",
    offset: "lg:mt-2",
  },
];

const TestimonialCard = memo(({ item }: { item: Testimonial }) => (
  <figure
    className={`group flex w-full max-w-[340px] flex-col justify-between gap-8 rounded-xs bg-white p-6 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:rotate-0 hover:shadow-lg hover:z-10 sm:p-7 ${item.tilt} ${item.offset}`}
  >
    <div className="flex flex-col gap-4">
      <span
        aria-hidden="true"
        className="font-heading text-5xl leading-none text-[rgb(var(--accent))]"
      >
        &ldquo;
      </span>
      <blockquote className="font-body text-sm font-semibold leading-relaxed text-[rgb(var(--foreground))] sm:text-base">
        {item.content}
      </blockquote>
    </div>

    <figcaption className="flex items-center gap-3">
      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[rgb(var(--border))]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover grayscale transition-all duration-500 ease-out group-hover:grayscale-0"
        />
      </div>
      <div className="min-w-0">
        <p className="font-heading text-sm font-semibold leading-tight text-[rgb(var(--foreground))]">
          {item.name}
        </p>
        <p className="mt-0.5 truncate font-body text-xs text-[rgb(var(--muted))]">
          {item.role}, {item.company}
        </p>
      </div>
    </figcaption>
  </figure>
));

TestimonialCard.displayName = "TestimonialCard";

function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative bg-[rgb(var(--background))] gutter py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1316px]">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            (KIND WORDS)
          </span>
          <h2
            id="testimonials-heading"
            className="mt-3 font-heading text-2xl font-semibold text-[rgb(var(--foreground))] sm:text-3xl lg:text-4xl"
          >
            What clients say
          </h2>
          <p className="mt-3 font-body text-sm text-[rgb(var(--muted))] sm:text-base">
            A few words from people I've built products with.
          </p>
        </div>

        <div className="grid grid-cols-1 justify-items-center gap-10 sm:gap-12 lg:grid-cols-3 lg:items-start lg:gap-10">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Testimonials);