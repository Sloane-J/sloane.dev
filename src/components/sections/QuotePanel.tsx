"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";

export default function QuotePanel() {
  return (
    <div className="relative flex flex-col justify-between min-h-[460px] lg:min-h-[520px] p-8 lg:p-12 bg-[rgb(var(--background))] border border-[rgb(var(--border))] rounded-md h-full overflow-hidden shadow-sm">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[rgb(var(--accent))]/5 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />

      <div className="relative z-10 flex flex-col gap-6">
        <span className="font-body text-[11px] tracking-[0.2em] uppercase text-[rgb(var(--accent))]">
          Ready to scope it
        </span>
        <h3 className="font-heading font-normal text-3xl lg:text-4xl text-[rgb(var(--foreground))] leading-[1.1]">
          Request a quote
        </h3>
      </div>

      <div className="relative z-10 mt-auto pt-12 flex flex-col gap-6">
        <p className="font-body text-sm text-[rgb(var(--muted))] leading-[1.8] max-w-sm">
          Answer a few short questions about your project and get a
          tailored, itemized estimate back directly.
        </p>

        <motion.a
          href="/quote"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group inline-flex items-center gap-3 bg-[rgb(var(--accent))] hover:bg-[rgb(var(--foreground))] text-white transition-all duration-300 font-body text-xs tracking-[0.15em] uppercase font-semibold px-8 py-5 rounded-full justify-center w-full sm:w-auto shadow-sm"
        >
          <FileText className="w-4 h-4" />
          <span>Start your quote</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </motion.a>
      </div>
    </div>
  );
}