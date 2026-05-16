import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

type ServiceCardProps = {
  description: string;
  icon: LucideIcon;
  number: string;
  title: string;
};

export function ServiceCard({
  description,
  icon: Icon,
  number,
  title
}: ServiceCardProps) {
  return (
    <FadeIn className="group border border-[var(--line)] bg-surface p-6 transition hover:-translate-y-1 hover:border-bronze hover:shadow-[0_24px_70px_rgba(34,31,27,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <span className="text-xs font-bold uppercase tracking-[0.28em] text-bronze">
          {number}
        </span>
        <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise">
          <Icon size={20} />
        </span>
      </div>
      <h3 className="mt-8 font-heading text-2xl leading-tight text-charcoal sm:mt-10 sm:text-3xl">
        {title}
      </h3>
      <p className="mt-4 leading-7 text-taupe">{description}</p>
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-turquoise">
        Explore
        <ArrowUpRight size={15} />
      </span>
    </FadeIn>
  );
}
