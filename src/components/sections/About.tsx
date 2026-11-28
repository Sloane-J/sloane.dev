"use client";

import { memo } from "react";

const skills = [
  "Full-Stack Development",
  "UI/UX Design",
  "React & Next.js",
  "Astro & TypeScript",
  "Database Architecture",
  "Design Systems",
];

const PORTRAIT_URL =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80";

function AboutMe() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-svh items-center bg-[rgb(var(--background))] px-6 py-16 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-[1316px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Larger tilted photo card with name & role below image */}
        <div className="group flex justify-center lg:col-span-5">
          <div className="w-full max-w-[440px] -rotate-3 bg-white p-3.5 pb-5 shadow-md ring-1 ring-[rgb(var(--border))] transition-all duration-500 ease-out group-hover:rotate-0 group-hover:shadow-lg sm:p-4 sm:pb-6 lg:max-w-[480px]">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[rgb(var(--border))]">
              <img
                src={PORTRAIT_URL}
                alt="Samuel Dorkey — Freelance Software Developer"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover grayscale transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:grayscale-0"
              />
            </div>

            <div className="pt-4 sm:pt-5">
              <p className="font-heading text-lg font-semibold leading-tight text-[rgb(var(--foreground))] sm:text-xl">
                Samuel Dorkey
              </p>
              <p className="mt-1 font-body text-xs text-[rgb(var(--muted))] sm:text-sm">
                Freelance Software Developer
              </p>
            </div>
          </div>
        </div>

        {/* Right: Editorial content & Contact pill */}
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            (ABOUT ME)
          </span>

          <h2
            id="about-heading"
            className="font-heading text-2xl font-semibold leading-snug text-[rgb(var(--foreground))] sm:text-3xl lg:text-4xl"
          >
            I believe good software feels obvious. My job is to do the hard
            engineering so your users don&apos;t have to.
          </h2>

          <p className="font-body max-w-2xl text-base leading-relaxed text-[rgb(var(--muted))] sm:text-lg">
            I build fast, thoughtful web applications and interfaces from the
            ground up. I work best with teams and founders who care about craft,
            ship steadily, and value clean architecture that scales without
            unnecessary complexity.
          </p>

          <div className="mt-1 flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[rgb(var(--border))] bg-white/80 px-3.5 py-1.5 font-body text-xs font-medium text-[rgb(var(--foreground))]/80 sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[rgb(var(--foreground))] px-6 py-3 font-body text-sm font-medium text-[rgb(var(--background))] transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:opacity-90"
          >
            <span>Get in touch</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default memo(AboutMe);