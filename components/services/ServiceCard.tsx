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
    <FadeIn className="group relative overflow-hidden border border-[var(--line)] bg-surface/82 p-6 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-turquoise/50 hover:bg-background hover:shadow-[var(--shadow-luxury)]">
      <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-turquoise via-bronze to-transparent transition duration-500 group-hover:scale-x-100" />
      <div className="flex items-start justify-between gap-4">
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-bronze">
          {number}
        </span>
        <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise-dark ring-1 ring-turquoise/20">
          <Icon size={20} />
        </span>
      </div>
      <h3 className="mt-8 font-heading text-2xl leading-tight text-bronze-dark sm:mt-10 sm:text-[1.75rem]">
        {title}
      </h3>
      <p className="mt-4 leading-7 text-taupe">{description}</p>
      <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-turquoise-dark transition group-hover:text-turquoise">
        Explore
        <ArrowUpRight size={15} />
      </span>
    </FadeIn>
  );
}
