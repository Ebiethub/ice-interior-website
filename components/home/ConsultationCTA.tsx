import Image from "next/image";
import { Mail } from "lucide-react";
import { brand } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function ConsultationCTA() {
  return (
    <section className="section-spacing bg-surface">
      <div className="luxury-container">
        <FadeIn className="relative isolate overflow-hidden bg-charcoal px-6 py-14 text-surface md:px-12 lg:px-16">
          <Image
            src="/images/home/lumina-hotel.jpg"
            alt="Warm luxury interior corridor with elegant lighting."
            fill
            sizes="100vw"
            className="-z-20 object-cover opacity-30"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/88 to-charcoal/45" />

          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
              Private Consultation
            </p>
            <h2 className="font-heading text-[clamp(2.25rem,9vw,3.75rem)] leading-tight md:text-6xl">
              Ready to give your space a refined new atmosphere?
            </h2>
            <p className="mt-6 max-w-2xl leading-8 text-surface/76">
              Share your room type, preferred mood, timeline, and budget range.
              Ice Interior will help shape the next clear design move.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href={`https://wa.me/${brand.whatsapp}`}
                className="w-full bg-bronze text-charcoal hover:bg-surface sm:w-auto"
                icon={<WhatsAppIcon size={17} />}
              >
                WhatsApp Us
              </Button>
              <Button
                href={`mailto:${brand.email}`}
                variant="secondary"
                className="w-full border-surface/30 text-surface hover:border-bronze hover:text-bronze sm:w-auto"
                icon={<Mail size={17} />}
              >
                Send Email
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
