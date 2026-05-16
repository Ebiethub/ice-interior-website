import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { brand } from "@/data/brand";
import { heroStats } from "@/data/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-surface">
      <Image
        src="/images/home/hero.jpg"
        alt="Luxury living room with warm natural light and refined neutral furniture."
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/96 via-background/72 to-background/20" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />

      <div className="luxury-container relative z-10 grid min-h-[calc(100vh-5rem)] items-center py-20">
        <FadeIn className="max-w-xl border border-white/70 bg-surface/84 p-7 shadow-[0_24px_80px_rgba(34,31,27,0.13)] backdrop-blur-md md:p-10">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
            {brand.service}
          </p>
          <h1 className="font-heading text-[clamp(2.75rem,13vw,4.5rem)] leading-[0.96] text-charcoal md:text-7xl">
            Transforming Spaces Into Timeless Luxury
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-taupe md:text-lg">
            Curating elegant, deeply personal interior environments for
            discerning residences, boutique hotels, and executive spaces.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/portfolio" className="w-full sm:w-auto" icon={<ArrowRight size={17} />}>
              View Portfolio
            </Button>
            <Button
              href={`https://wa.me/${brand.whatsapp}`}
              variant="secondary"
              className="w-full sm:w-auto"
              icon={<WhatsAppIcon size={17} />}
            >
              Book Consultation
            </Button>
          </div>

          <div className="mt-8 grid gap-3 border-t border-[var(--line)] pt-6 sm:grid-cols-2">
            {heroStats.map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm text-charcoal">
                <span className="grid size-9 place-items-center rounded-full bg-cyan-soft text-turquoise">
                  <item.icon size={17} />
                </span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
