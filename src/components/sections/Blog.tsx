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
    <section id="blog" className="bg-[#080807] w-full text-white py-14 sm:py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#1a1a1a] pb-4 sm:pb-6 mb-8 sm:mb-12 gap-3 sm:gap-4">
          <span className="font-mono text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[#FF5733]">
            005 / Writing & Projects
          </span>
          <div className="flex items-center gap-2 sm:gap-4 font-mono text-xs sm:text-sm tracking-[0.2em]">
            <span className="text-white">
              {String(filtered.length).padStart(2, "0")}
            </span>
            <span className="w-5 sm:w-8 h-[1px] bg-[#1a1a1a]" aria-hidden="true" />
            <span className="text-zinc-600">
              {String(blogPosts.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Title & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-10 mb-10 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="font-syne font-extrabold text-3xl sm:text-5xl lg:text-7xl text-white leading-[1.1] sm:leading-[1.05] tracking-tight"
          >
            Insights &<br />
            <span className="text-zinc-600">Updates</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-wrap gap-2 sm:gap-3"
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
                className={`font-mono text-[10px] sm:text-xs tracking-[0.1em] sm:tracking-[0.15em] uppercase px-4 sm:px-6 py-2 sm:py-3 border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080807] ${
                  selected === cat
                    ? "border-[#FF5733] text-white bg-[#FF5733]/10"
                    : "border-[#2a2a2a] text-zinc-400 hover:border-zinc-500 hover:text-white bg-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Posts Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.32, 0.72, 0, 1] }}
                className="group flex flex-col bg-[#111111] border border-[#1a1a1a] hover:border-[#333] transition-colors duration-300 rounded-lg sm:rounded-xl overflow-hidden"
              >
                {/* Image */}
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[16/10] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733]"
                  aria-label={`Read post: ${post.title}`}
                >
                  <img
                    src={post.image}
                    alt=""
                    role="presentation"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/800x500/111111/333333?text=Article+Image";
                    }}
                  />
                  <div className="absolute inset-0 bg-[#080807]/20 group-hover:bg-transparent transition-colors duration-500" aria-hidden="true" />

                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-white bg-[#FF5733] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-sm">
                      {post.category}
                    </span>
                  </div>
                </a>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5 sm:p-6 lg:p-8">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.1em] sm:tracking-[0.15em] uppercase text-zinc-500 mb-3 sm:mb-5">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="w-1 h-1 rounded-full bg-[#333]" aria-hidden="true" />
                    <span>{post.readTime} read</span>
                  </div>

                  <h3 className="font-syne font-bold text-lg sm:text-2xl text-white leading-[1.25] sm:leading-[1.2] mb-2.5 sm:mb-4 group-hover:text-[#FF5733] transition-colors duration-300 line-clamp-2">
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-visible:outline-none focus-visible:underline underline-offset-4"
                    >
                      {post.title}
                    </a>
                  </h3>

                  <p className="font-body text-sm sm:text-base text-zinc-400 leading-relaxed line-clamp-3 mb-5 sm:mb-8">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto flex items-end justify-between gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-[#1a1a1a]">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[9px] sm:text-[10px] tracking-[0.1em] text-zinc-500 border border-[#222] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 2 && (
                        <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.1em] text-zinc-500 border border-[#222] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-sm">
                          +{post.tags.length - 2}
                        </span>
                      )}
                    </div>

                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read full article: ${post.title}`}
                      className="w-8 h-8 sm:w-10 sm:h-10 flex shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] group-hover:bg-[#FF5733] text-zinc-400 group-hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
                    >
                      <ArrowUpRight size={16} className="sm:hidden group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                      <ArrowUpRight size={18} className="hidden sm:block group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-10 sm:mt-16 flex justify-center lg:justify-end"
        >
          <a
            href="https://sloane-dev-blog.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 sm:gap-3 font-mono text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.15em] uppercase text-zinc-400 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080807] px-2 py-1"
          >
            View all publications
            <span className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-[#2a2a2a] group-hover:border-[#FF5733] group-hover:bg-[#FF5733]/10 transition-all duration-300">
              <ArrowUpRight size={13} className="sm:hidden text-zinc-500 group-hover:text-[#FF5733]" />
              <ArrowUpRight size={14} className="hidden sm:block text-zinc-500 group-hover:text-[#FF5733]" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Blog);