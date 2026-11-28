"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { memo, useMemo, useState } from "react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags: string[];
  slug: string;
  link: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Work Profiles on Android — A Discovery Through Gaming",
    excerpt:
      "How a mobile game led me to discover Android's built-in work profile feature — a powerful tool hiding in plain sight.",
    date: "2025-11-22",
    readTime: "8 min",
    category: "Post",
    image: "/blog/work-profiles.webp",
    tags: ["Android", "Work Profiles", "Simcity Buildit"],
    slug: "android-work-profiles",
    link: "https://sloane-dev-blog.vercel.app/posts/android-work-profile",
  },
  {
    id: "2",
    title: "Q-Vault",
    excerpt:
      "A Laravel + Livewire system built to bring order to the chaos of past exam paper storage and access for university students.",
    date: "2025-01-25",
    readTime: "5 min",
    category: "Project",
    image: "/blog/q-vault.webp",
    tags: ["Laravel", "Livewire", "Supabase"],
    slug: "q-vault",
    link: "https://sloane-dev-blog.vercel.app/projects/q-vault",
  },
  {
    id: "3",
    title: "The Future of Web Development: What to Expect in 2024",
    excerpt:
      "Exploring upcoming trends and technologies that will shape the future of web development.",
    date: "2024-02-10",
    readTime: "6 min",
    category: "Docs",
    image: "/blog/astro.webp",
    tags: ["Web Development", "Trends", "Technology"],
    slug: "future-of-web-development",
    link: "https://sloane-dev-blog.vercel.app/docs/configuration",
  },
];

const categories = [
  "All",
  ...Array.from(new Set(blogPosts.map((p) => p.category))),
];

const EASE = [0.22, 1, 0.36, 1] as const;

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

function Blog() {
  const [selected, setSelected] = useState("All");
  const reduced = useReducedMotion();

  const filtered = useMemo(() => {
    return selected === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === selected);
  }, [selected]);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="relative bg-[rgb(var(--background))] px-6 py-20 sm:py-28 lg:px-10"
    >
      <div className="mx-auto w-full max-w-[1316px]">
        {/* Header Bar */}
        <div className="mb-10 flex items-center justify-between border-b border-[rgb(var(--border))] pb-4 sm:mb-14">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            (WRITING &amp; NOTES)
          </span>

          <div className="flex items-center gap-2.5 font-body text-xs tracking-[0.15em] text-[rgb(var(--muted))]">
            <span className="font-semibold text-[rgb(var(--foreground))]">
              {String(filtered.length).padStart(2, "0")}
            </span>
            <span className="h-[1px] w-5 bg-[rgb(var(--border))]" aria-hidden="true" />
            <span>{String(blogPosts.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Section Heading & Category Filters */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 md:flex-row md:items-end">
          <div>
            <motion.h2
              id="blog-heading"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="font-heading text-2xl font-semibold text-[rgb(var(--foreground))] sm:text-3xl lg:text-4xl"
            >
              Insights &amp; Builds
            </motion.h2>
            <p className="mt-2 font-body text-sm text-[rgb(var(--muted))] sm:text-base">
              Practical notes on engineering, product architecture, and shipping software.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter posts by category"
          >
            {categories.map((cat) => {
              const isActive = selected === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(cat)}
                  className={`rounded-full px-4 py-1.5 font-body text-xs font-medium transition-colors duration-200 sm:text-sm ${
                    isActive
                      ? "bg-[rgb(var(--foreground))] text-[rgb(var(--background))]"
                      : "border border-[rgb(var(--border))] bg-white/80 text-[rgb(var(--foreground))]/75 hover:border-[rgb(var(--foreground))]/40 hover:text-[rgb(var(--foreground))]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Posts Grid */}
        <motion.div
          layout={!reduced}
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                layout={!reduced}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{
                  duration: 0.35,
                  delay: reduced ? 0 : i * 0.05,
                  ease: EASE,
                }}
                className="group flex flex-col justify-between rounded-xs border border-[rgb(var(--border))] bg-white"
              >
                <div>
                  {/* Image */}
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read post: ${post.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[rgb(var(--border))] bg-[rgb(var(--border))]"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/800x500/ececec/111111?text=Article";
                      }}
                    />
                  </a>

                  {/* Meta & Copy */}
                  <div className="p-5 sm:p-6">
                    <div className="mb-3 flex items-center justify-between gap-2 font-body text-xs text-[rgb(var(--muted))]">
                      <span className="uppercase tracking-[0.14em] text-[rgb(var(--foreground))]">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <time dateTime={post.date}>
                          {formatDate(post.date)}
                        </time>
                        <span aria-hidden="true">&middot;</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="font-heading text-lg font-semibold leading-snug text-[rgb(var(--foreground))] transition-opacity duration-200 group-hover:opacity-75 sm:text-xl">
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {post.title}
                      </a>
                    </h3>

                    <p className="mt-2.5 font-body text-sm leading-relaxed text-[rgb(var(--muted))] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between gap-3 border-t border-[rgb(var(--border))] px-5 py-3.5 sm:px-6">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[rgb(var(--background))] px-2.5 py-0.5 font-body text-xs text-[rgb(var(--muted))]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read full article: ${post.title}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgb(var(--border))] text-[rgb(var(--foreground))] transition-colors duration-200 group-hover:bg-[rgb(var(--foreground))] group-hover:text-[rgb(var(--background))]"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Archive Link */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href="https://sloane-dev-blog.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))] bg-white px-6 py-2.5 font-body text-sm font-medium text-[rgb(var(--foreground))] transition-colors duration-200 hover:bg-[rgb(var(--foreground))] hover:text-[rgb(var(--background))]"
          >
            <span>View all publications</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default memo(Blog);