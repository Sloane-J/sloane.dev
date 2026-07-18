"use client";

import { motion } from "framer-motion";
import { FileText, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function QuotePanel() {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div className="flex flex-col justify-between p-8 lg:p-12 bg-white border border-[#E4E0D8] rounded-lg h-full">
      <div className="flex flex-col gap-5">
        <span className="font-mono text-[12px] tracking-[0.2em] uppercase text-[#FF5733]">
          Ready to scope it
        </span>
        <h3 className="font-heading font-extrabold text-3xl lg:text-4xl text-[#0D0D0C] leading-tight">
          Request a quote
        </h3>
        <p className="font-body text-sm text-[#4B4842] leading-[1.85] max-w-sm">
          Answer a few short questions about your project and get a
          tailored, itemized estimate back directly.
        </p>
      </div>

      <motion.a
        href="/quote"
        onHoverStart={() => setIsHovering(true)}
        onHoverEnd={() => setIsHovering(false)}
        whileTap={{ scale: 0.97 }}
        className="group relative inline-flex items-center gap-3 bg-[#FF5733] hover:opacity-90 transition-opacity text-white font-heading font-bold text-base tracking-wide px-9 py-5 rounded-sm overflow-hidden justify-center w-full sm:w-auto mt-10"
      >
        <FileText className="w-5 h-5 relative z-10" />
        <span className="relative z-10">Start your quote</span>
        <ArrowUpRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </motion.a>
    </div>
  );
}