import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";

type ServiceDetailProps = {
  alt: string;
  description: string;
  image: string;
  number: string;
  reversed?: boolean;
  title: string;
};

export function ServiceDetail({
  alt,
  description,
  image,
  number,
  reversed = false,
  title
}: ServiceDetailProps) {
  return (
    <FadeIn
      className={`grid items-center gap-8 border-t border-[var(--line)] py-10 lg:grid-cols-2 lg:py-14 ${
        reversed ? "lg:[&>div:first-child]:order-2" : ""
      }`}
    >
      <div className="group overflow-hidden bg-surface-muted">
        <div className="relative aspect-[4/3]">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
      </div>

      <div className="max-w-xl">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-bronze">
          {number}
        </span>
        <h3 className="mt-5 font-heading text-3xl leading-tight text-charcoal sm:text-4xl md:text-5xl">
          {title}
        </h3>
        <p className="mt-6 leading-8 text-taupe">{description}</p>
      </div>
    </FadeIn>
  );
}
