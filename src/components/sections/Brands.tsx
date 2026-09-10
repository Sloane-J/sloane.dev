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
    <section className="bg-[#E8E8E3] py-16 sm:py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="font-body text-xs sm:text-sm font-mono font-semibold tracking-wide text-[#8A8579] text-center"
        >
          Trusted by teams we've worked with
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="group flex items-center justify-center h-20 sm:h-24 px-8 sm:px-12 rounded-2xl bg-[#FDFDFB]/70 border border-[#0D0D0C]/8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                width={180}
                height={56}
                className="h-8 sm:h-10 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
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