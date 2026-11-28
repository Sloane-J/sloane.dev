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
      className="group flex items-center gap-4 p-5 bg-white hover:bg-[rgb(var(--accent))]/5 border border-[rgb(var(--border))] hover:border-[rgb(var(--accent))]/40 rounded-lg transition-colors duration-200"
    >
      {/* Square avatar */}
      <div className="w-16 h-16 flex-shrink-0 rounded-md overflow-hidden bg-[rgb(var(--background))]">
        <img
          src="/images/samuel-dorkey.jpg"
          alt="Samuel Dorkey, Lead Developer "
          className="w-full h-full object-cover object-top"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/200x200/ececec/888888?text=SD";
          }}
        />
      </div>

      {/* Role, name, CTA */}
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="font-heading font-bold text-base text-[rgb(var(--foreground))] truncate">
          Samuel Dorkey
        </span>
        <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-[rgb(var(--muted))]">
          Lead Developer
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[12px] tracking-[0.1em] uppercase text-[rgb(var(--accent))]">
          Let's talk
          <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.a>
  );
}