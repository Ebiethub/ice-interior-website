"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () =>
      activeCategory === "All Projects"
        ? portfolioItems
        : portfolioItems.filter((item) => item.categories.includes(activeCategory)),
    [activeCategory]
  );
  const selectedItem =
    selectedIndex === null ? null : filteredItems[selectedIndex] ?? null;
  const closePreview = useCallback(() => setSelectedIndex(null), []);
  const showNext = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? current : (current + 1) % filteredItems.length
    );
  }, [filteredItems.length]);
  const showPrevious = useCallback(() => {
    setSelectedIndex((current) =>
      current === null
        ? current
        : (current - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (!selectedItem) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePreview();
      }
      if (event.key === "ArrowRight") {
        showNext();
      }
      if (event.key === "ArrowLeft") {
        showPrevious();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closePreview, selectedItem, showNext, showPrevious]);

  return (
    <section className="section-spacing bg-background">
      <div className="luxury-container">
        <div className="grid gap-8 border-y border-[var(--line)] py-6 lg:grid-cols-[0.42fr_1fr] lg:items-center">
          <p className="font-heading text-2xl leading-tight text-bronze-dark">
            Curated by atmosphere, layout, and finishing detail.
          </p>
          <div
            aria-label="Portfolio category filters"
            className="flex min-w-0 gap-3 overflow-x-auto pr-2 sm:gap-4 md:flex-wrap md:justify-end"
            role="list"
          >
            {portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`border px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition ${
                    isActive
                      ? "border-turquoise bg-cyan-soft text-turquoise-dark"
                      : "border-[var(--line)] bg-surface/70 text-taupe hover:border-bronze/50 hover:text-charcoal"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 md:mt-14 md:grid-cols-12 md:gap-y-14">
          {filteredItems.map((item, index) => (
            <div
              key={item.title}
              className={`fade-in-up ${spanClasses[item.span ?? "medium"]}`}
            >
              <PortfolioCard item={item} onOpen={() => setSelectedIndex(index)} />
            </div>
          ))}
        </div>
      </div>

      {selectedItem && selectedIndex !== null ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-charcoal/82 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.title} preview`}
        >
          <button
              type="button"
              onClick={closePreview}
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-surface/25 bg-surface/10 text-surface backdrop-blur-md transition hover:border-turquoise hover:text-turquoise"
              aria-label="Close preview"
            >
              <X size={20} />
          </button>

          <button
              type="button"
              onClick={showPrevious}
              className="absolute left-4 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-surface/25 bg-surface/10 text-surface backdrop-blur-md transition hover:border-turquoise hover:text-turquoise md:grid"
              aria-label="Previous project"
            >
              <ChevronLeft size={22} />
          </button>

          <div className="w-full max-w-6xl overflow-hidden border border-surface/18 bg-background shadow-[0_34px_100px_rgba(0,0,0,0.38)]">
            <div className="relative aspect-[4/3] max-h-[72vh] bg-charcoal md:aspect-[16/10]">
              <Image
                src={selectedItem.image}
                alt={`${selectedItem.title} enlarged interior project`}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                quality={82}
                className="object-cover"
              />
            </div>
            <div className="grid gap-4 p-5 md:grid-cols-[1fr_0.34fr] md:p-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-turquoise-dark">
                  {selectedItem.categoryLabel}
                </p>
                <h3 className="mt-2 font-heading text-3xl leading-tight text-bronze-dark md:text-[2.25rem]">
                  {selectedItem.title}
                </h3>
                <p className="mt-4 max-w-2xl leading-7 text-taupe">
                  {selectedItem.description}
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-taupe">
                  Location
                </p>
                <p className="mt-2 text-charcoal">{selectedItem.location}</p>
              </div>
            </div>
          </div>

          <button
              type="button"
              onClick={showNext}
              className="absolute right-4 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-surface/25 bg-surface/10 text-surface backdrop-blur-md transition hover:border-turquoise hover:text-turquoise md:grid"
              aria-label="Next project"
            >
              <ChevronRight size={22} />
          </button>
        </div>
      ) : null}
    </section>
  );
}
