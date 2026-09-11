"use client";

import { motion } from "framer-motion";
import { memo, useState } from "react";

const brands = [
  {
    name: "MabeCare Foundation",
    logo: "/brands/mabecare-logo.png",
  },
  {
    name: "Acadex",
    logo: "/brands/acadex-logo.png",
  },
  {
    name: "Affiliate Nexus",
    logo: "/brands/affiliate-nexus-logo.png",
  },
  {
    name: "Jaaziel Trading Ent.",
    logo: "/brands/jaaziel-logo.png",
  },
];

const BrandItem = memo(({ brand }: { brand: { name: string; logo: string } }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="group relative flex items-center justify-center h-20 sm:h-24 px-4 sm:px-6">
      {!hasError ? (
        <img
          src={brand.logo}
          alt={brand.name}
          width={180}
          height={56}
          className="h-8 sm:h-10 w-auto object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          loading="lazy"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex items-center justify-center px-4 py-2 rounded-lg bg-[#0D0D0C]/5 text-[#0D0D0C]/60 group-hover:text-[#0D0D0C] transition-colors duration-300">
          <span className="font-mono font-semibold text-xs sm:text-sm tracking-wider uppercase text-center">
            {brand.name}
          </span>
        </div>
      )}
    </div>
  );
});

BrandItem.displayName = "BrandItem";

function Brands() {
  return (
    <section className="relative bg-[#E8E8E3] py-20 sm:py-28 px-6 lg:px-10 overflow-hidden border-t border-b border-[#0D0D0C]/10">
      <div className="relative max-w-7xl mx-auto w-full flex flex-col items-center">
        {/* Section Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-[#8A8579] mb-10 sm:mb-14"
        >
          <span className="w-2 h-2 rounded-full bg-[#FF5733]" />
          <span>Trusted By Forward-Thinking Teams</span>
          <span className="w-2 h-2 rounded-full bg-[#FF5733]" />
        </motion.div>

        {/* Brands Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 items-center justify-items-center"
        >
          {brands.map((brand) => (
            <BrandItem key={brand.name} brand={brand} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default memo(Brands);