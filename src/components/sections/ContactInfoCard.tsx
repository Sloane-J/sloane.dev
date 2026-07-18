"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const WHATSAPP_NUMBER = "233257774919";

export default function ContactInfoCard() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="group flex items-center gap-4 p-5 bg-white hover:bg-[#FBEEE0] border border-[#E4E0D8] hover:border-[#FF5733]/40 rounded-md transition-colors duration-200"
    >
      {/* Square avatar */}
      <div className="w-16 h-16 flex-shrink-0 rounded-full overflow-hidden bg-[#E4E0D8]">
        <img
          src="/images/samuel-dorkey.jpg"
          alt="Samuel Dorkey, Team Lead at Sloane Dev"
          className="w-full h-full object-cover object-top"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/200x200/E4E0D8/8A8579?text=SD";
          }}
        />
      </div>

      {/* Role, name, CTA */}
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8A8579]">
          Team Lead at Sloane Dev
        </span>
        <span className="font-heading font-bold text-base text-[#0D0D0C] truncate">
          Samuel Dorkey
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[12px] tracking-[0.1em] uppercase text-[#FF5733]">
          Let's talk
          <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.a>
  );
}