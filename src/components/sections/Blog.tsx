"use client";

import { AnimatePresence, motion } from "framer-motion";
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

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const Blog = () => {
  const [selected, setSelected] = useState("All");

  const filtered = useMemo(() => {
    return selected === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === selected);
  }, [selected]);

  return (
    <section id="blog" className="w-full text-white py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 sm:mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF5733] font-normal">
            005 / WRITING & PROJECTS
          </span>
          <div className="flex items-center gap-3 font-mono text-xs font-normal text-zinc-500">
            <span className="text-white">
              {String(filtered.length).padStart(2, "0")}
            </span>
            <span className="w-4 h-[1px] bg-white/20" aria-hidden="true" />
            <span>{String(blogPosts.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Title & Flat Filter Bar */}
        <div className="flex flex-col items-center text-center gap-4 mb-8 sm:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="font-syne font-normal text-2xl sm:text-4xl text-white tracking-tight"
          >
            Insights & <span className="text-zinc-500">Updates</span>
          </motion.h2>

          {/* Minimal Text Filters */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-1"
            role="tablist"
            aria-label="Filter blog posts by category"
          >
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                role="tab"
                aria-selected={selected === cat}
                onClick={() => setSelected(cat)}
                className={`font-mono text-xs tracking-wider uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:underline ${
                  selected === cat
                    ? "text-[#FF5733] font-medium"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid without container backgrounds or card boxes */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="group flex flex-col"
              >
                {/* Thumbnail Image */}
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[16/9] overflow-hidden bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733] mb-3"
                  aria-label={`Read post: ${post.title}`}
                >
                  <img
                    src={post.image}
                    alt=""
                    role="presentation"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/600x337/111111/333333?text=Article";
                    }}
                  />
                  <div className="absolute top-2 left-2">
                    <span className="font-mono text-[9px] tracking-wider uppercase text-white bg-[#FF5733] px-1.5 py-0.5 font-normal">
                      {post.category}
                    </span>
                  </div>
                </a>

                {/* Body Content */}
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase text-zinc-500 mb-1.5">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span className="text-zinc-700">•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-syne font-medium text-sm sm:text-base text-white leading-snug mb-1.5 group-hover:text-[#FF5733] transition-colors duration-200 line-clamp-2">
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-visible:outline-none focus-visible:underline"
                  >
                    {post.title}
                  </a>
                </h3>

                <p className="font-body text-xs text-zinc-400 leading-relaxed line-clamp-2 mb-3">
                  {post.excerpt}
                </p>

                {/* Metadata Row */}
                <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9px] tracking-wide text-zinc-500"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read full article: ${post.title}`}
                    className="text-zinc-500 group-hover:text-[#FF5733] transition-colors duration-200"
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer Link */}
        <div className="mt-8 pt-4 border-t border-white/10 flex justify-center">
          <a
            href="https://sloane-dev-blog.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-white transition-colors duration-200"
          >
            View all publications
            <ArrowUpRight
              size={14}
              className="text-zinc-500 group-hover:text-[#FF5733] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
            />
          </a>
        </div>

      </div>
    </section>
  );
};

export default memo(Blog);