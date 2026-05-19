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
      className={`grid items-center gap-8 border-t border-[var(--line)] py-9 lg:grid-cols-[1.05fr_0.95fr] lg:py-12 ${
        reversed ? "lg:[&>div:first-child]:order-2" : ""
      }`}
    >
      <div className="luxury-image-frame group overflow-hidden bg-surface-muted">
        <div className="relative aspect-[4/3]">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={78}
            className="object-cover transition duration-700 group-hover:scale-[1.035]"
          />
        </div>
      </div>

      <div className="max-w-xl border-l border-bronze/30 pl-6">
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-turquoise-dark">
          {number}
        </span>
        <h3 className="mt-5 font-heading text-[1.75rem] leading-tight text-bronze-dark sm:text-[2rem] md:text-[2.35rem]">
          {title}
        </h3>
        <p className="mt-6 leading-8 text-taupe">{description}</p>
      </div>
    </FadeIn>
  );
}
