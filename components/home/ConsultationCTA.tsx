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
        <FadeIn className="relative isolate overflow-hidden bg-charcoal text-surface shadow-[var(--shadow-luxury)]">
          <Image
            src="/images/hero/hero-aerial-luxury-living-room.jpg"
            alt="Aerial view of a luxury living room with refined lighting and open volume."
            fill
            sizes="100vw"
            quality={78}
            className="-z-20 object-cover opacity-[0.34]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/88 to-charcoal/50" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bronze/70 to-transparent" />

          <div className="grid gap-8 px-5 py-12 sm:px-6 md:px-10 lg:grid-cols-[1fr_0.45fr] lg:px-14 lg:py-14">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-bronze">
                Schedule Your Consultation
              </p>
              <h2 className="font-heading text-[clamp(1.9rem,5.2vw,3rem)] leading-tight">
                Your space deserves intentional design and refined execution.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-surface/76">
                We do not simply decorate spaces. We create refined environments
                that elevate experiences and bring your fantasy to reality.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={`https://wa.me/${brand.whatsapp}`}
                  className="w-full sm:w-auto"
                  icon={<WhatsAppIcon size={17} />}
                >
                  Schedule Consultation
                </Button>
                <Button
                  href={`mailto:${brand.email}`}
                  variant="secondary"
                  className="w-full border-surface/30 bg-surface/10 text-surface backdrop-blur-md hover:border-bronze hover:text-bronze sm:w-auto"
                  icon={<Mail size={17} />}
                >
                  Send Email
                </Button>
              </div>
            </div>

            <div className="hidden border-l border-surface/20 pl-8 text-sm leading-7 text-surface/68 lg:block">
              <p className="font-heading text-2xl leading-snug text-bronze">
                Begin with a conversation. Leave with a clear direction.
              </p>
              <p className="mt-5">
                From first consultation to final handover, the experience is
                structured, expressive, and carefully managed.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
