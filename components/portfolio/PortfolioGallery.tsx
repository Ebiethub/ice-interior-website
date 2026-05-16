"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioCategories, portfolioItems, type PortfolioCategory } from "@/data/portfolio";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";

const spanClasses: Record<string, string> = {
  large: "md:col-span-8",
  medium: "md:col-span-6",
  tall: "md:col-span-4 md:mt-20",
  wide: "md:col-span-12"
};

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All Projects");

  const filteredItems =
    activeCategory === "All Projects"
      ? portfolioItems
      : portfolioItems.filter((item) => item.categories.includes(activeCategory));

  return (
    <section className="section-spacing bg-background">
      <div className="luxury-container">
        <div className="overflow-x-auto border-y border-[var(--line)] py-5">
          <div
            aria-label="Portfolio category filters"
            className="flex min-w-max gap-5 pr-2 sm:gap-6 md:min-w-0 md:flex-wrap md:justify-center"
            role="list"
          >
            {portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`border-b pb-2 text-xs font-bold uppercase tracking-[0.22em] transition ${
                    isActive
                      ? "border-bronze text-bronze-dark"
                      : "border-transparent text-taupe hover:text-charcoal"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 md:mt-14 md:grid-cols-12 md:gap-y-14">
          {filteredItems.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={spanClasses[item.span ?? "medium"]}
            >
              <PortfolioCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
