import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processHighlights } from "@/data/home";

export function AboutPreview() {
  return (
    <section className="section-spacing bg-background">
      <div className="luxury-container grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr]">
        <FadeIn className="relative lg:pl-8">
          <div className="absolute -left-2 top-10 hidden h-[72%] w-px bg-gradient-to-b from-transparent via-bronze/45 to-transparent lg:block" />
          <div className="luxury-image-frame relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/about/about-calm-lounge-corner.jpg"
              alt="Calm refined lounge corner styled by Ice Interiorr."
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              quality={78}
              className="object-cover transition duration-700 hover:scale-[1.025]"
            />
          </div>
          <div className="luxury-panel absolute -bottom-7 right-5 hidden w-64 p-6 md:block">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-turquoise-dark">
              Ice Interiorr
            </p>
            <p className="mt-3 font-heading text-2xl leading-tight text-bronze-dark">Function first. Beauty always.</p>
          </div>
        </FadeIn>

        <FadeIn className="lg:pt-10">
          <SectionHeading
            eyebrow="Who We Are"
            title="Transforming ordinary spaces into intentional, harmonious environments."
            description="Ice Interiorr was founded with a clear vision: to create interiors that leave lasting impressions through structure, balance, and thoughtful finishing."
          />
          <p className="mt-6 max-w-2xl leading-8 text-taupe">
            Many spaces have untapped potential, lacking cohesion,
            functionality, and refined detailing. Ice Interiorr bridges that
            gap with professional solutions tailored to each client&apos;s lifestyle,
            vision, and budget.
          </p>

          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {processHighlights.map((item) => (
              <div key={item.value} className="border-l border-bronze/30 bg-surface/72 px-5 py-4 shadow-[0_14px_38px_rgba(38,31,24,0.05)]">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-turquoise-dark">
                  {item.value}
                </p>
                <p className="mt-3 font-medium text-charcoal">{item.label}</p>
              </div>
            ))}
          </div>

          <a
            href="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-turquoise transition hover:text-turquoise-dark"
          >
            Learn the Ice Interiorr story
            <ArrowUpRight size={16} />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
