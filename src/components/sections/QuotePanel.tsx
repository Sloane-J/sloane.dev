"use client";

import { motion } from "framer-motion";
import { FileText, ArrowRight } from "lucide-react";

export default function QuotePanel() {
  return (
    <div className="relative flex flex-col justify-between p-8 lg:p-12 bg-[#080807] border border-[#1a1a1a] rounded-md h-full overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF5733]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative z-10 flex flex-col gap-6">
        <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FF5733]">
          Ready to scope it
        </span>
        <h3 className="font-syne font-extrabold text-3xl lg:text-4xl text-white leading-[1.1]">
          Request a quote
        </h3>
        <p className="font-body text-sm text-zinc-400 leading-[1.8] max-w-sm">
          Answer a few short questions about your project and get a
          tailored, itemized estimate back directly.
        </p>
      </div>

      <motion.a
        href="/quote"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative z-10 inline-flex items-center gap-3 bg-[#FF5733] hover:bg-white text-white hover:text-[#080807] transition-all duration-300 font-mono text-xs tracking-[0.15em] uppercase font-semibold px-8 py-5 rounded-xl justify-center w-full sm:w-auto mt-10 shadow-[0_0_20px_rgba(255,87,51,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
      >
        <FileText className="w-4 h-4" />
        <span>Start your quote</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </motion.a>
    </div>
  );
}