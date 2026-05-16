import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { brand } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="luxury-container grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:py-24">
        <FadeIn>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
            Services
          </p>
          <h1 className="font-heading text-[clamp(2.75rem,13vw,4.5rem)] leading-[0.96] text-charcoal md:text-7xl">
            Curated Environments. Ancestral Modernity.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-taupe">
            Our services are tailored for those who seek spaces that resonate
            with warmth, history, and contemporary minimalism.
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

        <FadeIn className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted shadow-[0_24px_80px_rgba(34,31,27,0.12)]">
            <Image
              src="/images/services/interior-decoration.jpg"
              alt="Curated luxury interior decoration with warm neutral details."
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-5 hidden bg-surface px-6 py-5 shadow-xl md:block">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-turquoise">
              Ice Interior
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
