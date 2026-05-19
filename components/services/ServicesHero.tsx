import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { brand } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-surface via-background to-background" />
      <div className="luxury-container grid min-h-[600px] items-center gap-10 py-14 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <FadeIn className="lg:pr-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.1em] text-bronze">
            Services
          </p>
          <h1 className="text-wrap font-heading text-[clamp(1.85rem,8vw,4rem)] leading-[1.1] text-bronze-dark">
            Elegant, functional interiors for residential and commercial spaces.
          </h1>
          <p className="mt-7 max-w-[17rem] text-base leading-8 text-taupe sm:max-w-2xl md:text-lg">
            From concept development to project supervision, Ice Interiorr
            delivers refined solutions tailored to your lifestyle, taste,
            budget, and business goals.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#services-grid" className="w-full sm:w-auto" icon={<ArrowRight size={17} />}>
              Explore Services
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
        </FadeIn>

        <FadeIn className="relative lg:pl-8">
          <div className="absolute -left-1 top-12 hidden h-[70%] w-px bg-gradient-to-b from-transparent via-bronze/45 to-transparent lg:block" />
          <div className="luxury-image-frame relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/hero/hero-bright-open-kitchen-dining.jpg"
              alt="Bright open kitchen and dining interior introducing Ice Interiorr services."
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={84}
              className="object-cover"
            />
          </div>
          <div className="luxury-panel absolute -bottom-6 -left-5 hidden max-w-xs px-6 py-5 md:block">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-turquoise-dark">
              Ice Interiorr
            </p>
            <p className="mt-2 font-heading text-3xl text-charcoal">
              Luxury Decoration
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
