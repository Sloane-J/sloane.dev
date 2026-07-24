"use client";

import { motion } from "framer-motion";
import { memo } from "react";

// Only include clients you've confirmed are okay to display publicly.
// Swap `logo` paths for real files once ready, onError falls back to a
// text placeholder so nothing breaks if a path is missing.
const brands = [
  {
    name: "MabeCare Foundation",
    logo: "/brands/mabecare-logo.png",
  },
  // { name: "Client Name", logo: "/brands/client-logo.png" },
  // { name: "Client Name", logo: "/brands/client-logo.png" },
];

function Brands() {
  return (
    <section className="bg-[#E8E8E3] py-14 sm:py-20 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#8A8579] text-center mb-8 sm:mb-12"
        >
          Brands we have worked with
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-x-10 sm:gap-x-16 gap-y-8"
        >
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex items-center justify-center h-10 sm:h-12 opacity-90 hover:opacity-100 transition-opacity duration-300"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                width={160}
                height={48}
                className="h-full w-auto object-contain max-w-[140px] sm:max-w-[160px]"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = e.currentTarget.nextElementSibling;
                  if (fallback) fallback.classList.remove("hidden");
                }}
              />
              <span className="hidden font-heading font-bold text-sm sm:text-base text-[#0D0D0C]">
                {brand.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default memo(Brands);