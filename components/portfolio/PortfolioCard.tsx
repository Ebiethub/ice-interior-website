import Image from "next/image";
import { ArrowUpRight, Eye, MapPin } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";

const aspectClasses: Record<NonNullable<PortfolioItem["span"]>, string> = {
  large: "aspect-[4/3]",
  medium: "aspect-square",
  tall: "aspect-[3/4]",
  wide: "aspect-[21/9] max-md:aspect-[4/3]"
};

export function PortfolioCard({
  item,
  onOpen
}: {
  item: PortfolioItem;
  onOpen?: () => void;
}) {
  const span = item.span ?? "medium";

  return (
    <article className="group">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Preview ${item.title}`}
        className={`luxury-image-frame relative mb-6 block w-full overflow-hidden bg-surface-muted text-left ${aspectClasses[span]}`}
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
          quality={78}
          className="object-cover transition duration-700 group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/76 via-charcoal/12 to-transparent opacity-100 transition duration-500 sm:opacity-0 sm:group-hover:opacity-100" />
        <div className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-surface/30 bg-charcoal/45 text-surface opacity-100 backdrop-blur-md transition duration-500 sm:opacity-0 sm:group-hover:opacity-100">
          <Eye size={17} />
        </div>
        <div className="absolute inset-x-0 bottom-0 translate-y-0 p-5 text-left text-surface opacity-100 transition duration-500 sm:translate-y-4 sm:p-6 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <p className="text-sm leading-6 text-surface/82">{item.description}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-cyan-soft">
            Preview Project <ArrowUpRight size={15} />
          </span>
        </div>
      </button>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:justify-between sm:gap-5">
        <div>
          <h3 className="font-heading text-[1.65rem] leading-tight text-bronze-dark transition group-hover:text-turquoise-dark md:text-[2rem]">
            {item.title}
          </h3>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.1em] text-taupe">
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
