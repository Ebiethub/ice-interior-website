import type { ElementType } from "react";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

type ContactCardProps = {
  detail: string;
  href: string;
  icon: ElementType<{ className?: string; size?: number }>;
  note: string;
  title: string;
};

export function ContactCard({ detail, href, icon: Icon, note, title }: ContactCardProps) {
  return (
    <FadeIn>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className="group block border border-[var(--line)] bg-surface p-6 transition hover:-translate-y-1 hover:border-bronze hover:shadow-[0_24px_70px_rgba(34,31,27,0.08)]"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise">
            <Icon size={20} />
          </span>
          <ArrowUpRight className="text-bronze opacity-0 transition group-hover:opacity-100" size={18} />
        </div>
        <h3 className="mt-7 font-heading text-3xl text-charcoal">{title}</h3>
        <p className="mt-2 break-words font-medium text-charcoal">{detail}</p>
        <p className="mt-3 leading-7 text-taupe">{note}</p>
      </a>
    </FadeIn>
  );
}
