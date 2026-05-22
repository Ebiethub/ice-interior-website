import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { brand } from "@/data/brand";
import { heroStats } from "@/data/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden bg-charcoal text-surface">
      <Image
        src="/images/hero/hero-double-height-luxury-living.jpg"
        alt="Double-height luxury living room with warm lighting, refined furniture, and a dramatic premium atmosphere."
        fill
        priority
        sizes="100vw"
        quality={85}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(38,31,24,0.92)_0%,rgba(38,31,24,0.72)_39%,rgba(38,31,24,0.24)_72%,rgba(38,31,24,0.12)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(201,164,93,0.12)_0%,transparent_31%,rgba(31,207,193,0.09)_100%)]" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(90deg,rgba(246,241,232,0.2)_1px,transparent_1px),linear-gradient(180deg,rgba(246,241,232,0.12)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background via-background/72 to-transparent" />

      <div className="luxury-container relative z-10 grid min-h-[calc(100svh-4.5rem)] items-center py-14 md:py-16 lg:py-20">
        <FadeIn className="max-w-3xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-turquoise" />
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-bronze-soft">
              Ice Interior Decoration & Styling
            </p>
          </div>
          <h1 className="max-w-[16rem] text-wrap font-heading text-[clamp(1.85rem,8.5vw,4rem)] leading-[1.08] text-surface sm:max-w-4xl">
            Designing Spaces with Elegance, Purpose & Precision
          </h1>
          <p className="mt-6 max-w-[17rem] text-base leading-8 text-surface/82 sm:max-w-2xl md:text-[1.05rem]">
            Ice Interiorr transforms residential and commercial spaces into
            sophisticated, functional, and timeless environments.
          </p>
          <p className="mt-4 max-w-[17rem] leading-8 text-surface/70 sm:max-w-2xl">
            Exceptional design goes beyond aesthetics. It enhances lifestyle,
            improves comfort, and reflects identity through beauty, purpose,
            and lasting appeal.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/portfolio" className="w-full sm:w-auto" icon={<ArrowRight size={17} />}>
              View Portfolio
            </Button>
            <Button
              href={`https://wa.me/${brand.whatsapp}`}
              variant="secondary"
              className="w-full border-surface/30 bg-surface/10 text-surface backdrop-blur-md hover:border-turquoise hover:bg-cyan-soft hover:text-charcoal sm:w-auto"
              icon={<WhatsAppIcon size={17} />}
            >
              Book a Consultation Today
            </Button>
          </div>

          <div className="mt-10 grid max-w-xl gap-3 border-t border-surface/20 pt-6 sm:grid-cols-2">
            {heroStats.map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm text-surface/78">
                <span className="grid size-9 place-items-center rounded-full bg-cyan-soft text-turquoise-dark">
                  <item.icon size={17} />
                </span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        <div className="absolute bottom-8 right-0 z-10 hidden max-w-xs border-l border-bronze/50 pl-6 text-sm leading-7 text-surface/68 lg:block">
          <ArrowDownRight className="mb-4 text-turquoise" size={22} />
          Warmth, balance, and detail-led execution for spaces that deserve a
          quieter kind of grandeur.
        </div>
      </div>
    </section>
  );
}
