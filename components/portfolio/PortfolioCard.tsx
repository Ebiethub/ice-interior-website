import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";

const aspectClasses: Record<NonNullable<PortfolioItem["span"]>, string> = {
  large: "aspect-[4/3]",
  medium: "aspect-square",
  tall: "aspect-[3/4]",
  wide: "aspect-[21/9] max-md:aspect-[4/3]"
};

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  const span = item.span ?? "medium";

  return (
    <article className="group">
      <div
        className={`relative mb-6 overflow-hidden border border-[var(--line)] bg-surface-muted ${aspectClasses[span]}`}
      >
        <Image
          src={item.image}
          alt={`${item.title} interior project`}
          fill
          sizes={
            span === "wide"
              ? "100vw"
              : span === "large"
                ? "(min-width: 768px) 66vw, 100vw"
                : "(min-width: 768px) 50vw, 100vw"
          }
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/76 via-charcoal/12 to-transparent opacity-100 transition duration-500 sm:opacity-0 sm:group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 translate-y-0 p-5 text-surface opacity-100 transition duration-500 sm:translate-y-4 sm:p-6 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <p className="text-sm leading-6 text-surface/82">{item.description}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-bronze">
            View Project <ArrowUpRight size={15} />
          </span>
        </div>
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:justify-between sm:gap-5">
        <div>
          <h3 className="font-heading text-3xl leading-tight text-charcoal transition group-hover:text-bronze-dark md:text-4xl">
            {item.title}
          </h3>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-taupe">
            {item.categoryLabel}
          </p>
        </div>
        <p className="flex items-center gap-2 text-sm text-taupe">
          <MapPin size={15} className="text-turquoise" />
          {item.location}
        </p>
      </div>
    </article>
  );
}
