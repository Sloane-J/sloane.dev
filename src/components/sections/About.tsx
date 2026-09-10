"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  LayoutGrid,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { memo } from "react";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  },
});

const features = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "Production-ready web applications, storefronts, POS tools, and admin control panels. Engineered with clean code, type safety, and scalable database architecture.",
  },
  {
    icon: Rocket,
    title: "Performance First",
    description:
      "Sub-second page loads, tight SEO optimization, and 100/100 Core Web Vitals targets. Zero template bloat, built purely with modern frameworks.",
  },
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security",
    description:
      "OAuth, fine-grained access control, encrypted database records, and secure Paystack / Stripe integrations built straight into the core.",
  },
  {
    icon: Globe,
    title: "Built for Real Users",
    description:
      "Pixel-perfect frontend execution paired with robust API gateways. Designed to run high-concurrency business workflows smoothly.",
  },
];

const techStack = [
  "Next.js 15",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js",
  "Fastify",
  "Supabase",
  "PostgreSQL",
  "Drizzle ORM",
  "Laravel",
  "Vite",
];

const processSteps = [
  {
    number: "01",
    title: "Architecture & Discovery",
    description: "Mapping database schemas, route structures, and UI state before writing line one.",
  },
  {
    number: "02",
    title: "Agile Sprints",
    description: "Building component systems and backend routes with weekly staging builds for testing.",
  },
  {
    number: "03",
    title: "Hardening & Optimization",
    description: "Stress testing API latency, verifying RBAC permissions, and auditing lighthouse scores.",
  },
  {
    number: "04",
    title: "Production Deployment",
    description: "Seamless launch execution, CI/CD pipeline configuration, and monitoring setup.",
  },
];

const stats = [
  { label: "Lighthouse Performance Target", value: "98+" },
  { label: "Average API Response Time", value: "<80ms" },
  { label: "Deployment Reliability", value: "99.9%" },
  { label: "Custom Code Base", value: "100%" },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative bg-[#080807] text-white py-24 sm:py-36 px-6 lg:px-10 overflow-hidden"
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF5733]/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 right-10 w-[400px] h-[400px] bg-white/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Header Intro */}
        <motion.div
          variants={fadeUp(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-24"
        >
          <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight">
            We build high-converting web apps{" "}
            <span className="text-[#FF5733] font-medium block sm:inline">
              your users will actually love using.
            </span>
          </h2>
          <p className="font-body text-sm sm:text-base lg:text-lg text-zinc-400 leading-relaxed mt-6 max-w-2xl mx-auto">
            Sloane Dev turns complex business requirements into fast, production-ready
            digital platforms — for startups, fast-growing brands, and
            organisations that need software built properly.
          </p>
        </motion.div>
        
        {/* Bento Grid Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-24">
          {/* Main Hero Card */}
          <motion.div
            variants={fadeUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="sm:row-span-2 bg-[#0e0e0d] border border-white/5 hover:border-white/15 transition-all duration-500 rounded-3xl p-8 flex flex-col justify-between group relative overflow-hidden shadow-2xl"
          >
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#FF5733] group-hover:scale-110 transition-all duration-300">
              <Code2 className="w-6 h-6 text-white" />
            </div>

            <div className="my-12">
              <span className="font-mono text-xs uppercase tracking-wider text-[#FF5733] mb-2 block">
                Core Competency
              </span>
              <h3 className="font-heading font-semibold text-xl lg:text-2xl mb-3">
                {features[0].title}
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {features[0].description}
              </p>
            </div>

            {/* Visual Mini Diagram Widget */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/5 font-mono text-[11px] text-zinc-400 space-y-2">
              <div className="flex items-center justify-between text-zinc-300 border-b border-white/5 pb-2">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#FF5733]" /> API Layer
                </span>
                <span className="text-emerald-400">REST / GraphQL</span>
              </div>
              <div className="flex items-center justify-between text-zinc-300">
                <span className="flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-[#FF5733]" /> Database
                </span>
                <span className="text-zinc-400">PostgreSQL / Supabase</span>
              </div>
            </div>
          </motion.div>

          {/* Feature 2 */}
          <motion.div
            variants={fadeUp(0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#0e0e0d] border border-white/5 hover:border-white/15 transition-all duration-500 rounded-3xl p-8 flex flex-col justify-between gap-6 group relative"
          >
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#FF5733] group-hover:scale-110 transition-all duration-300">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg lg:text-xl mb-2">
                {features[1].title}
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {features[1].description}
              </p>
            </div>
          </motion.div>

          {/* Feature 3 */}
          <motion.div
            variants={fadeUp(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#0e0e0d] border border-white/5 hover:border-white/15 transition-all duration-500 rounded-3xl p-8 flex flex-col justify-between gap-6 group relative"
          >
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#FF5733] group-hover:scale-110 transition-all duration-300">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg lg:text-xl mb-2">
                {features[2].title}
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {features[2].description}
              </p>
            </div>
          </motion.div>

          {/* Feature 4 (Wide Card) */}
          <motion.div
            variants={fadeUp(0.5)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="sm:col-span-2 bg-[#0e0e0d] border border-white/5 hover:border-white/15 transition-all duration-500 rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 group"
          >
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#FF5733] group-hover:scale-110 transition-all duration-300 shrink-0">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg lg:text-xl mb-2">
                {features[3].title}
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm max-w-2xl">
                {features[3].description}
              </p>
            </div>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
};

export default memo(About);