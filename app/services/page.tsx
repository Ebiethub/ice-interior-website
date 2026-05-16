import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { brand } from "@/data/brand";
import { serviceProcess, serviceReasons, services } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { ServicesHero } from "@/components/services/ServicesHero";
import { createPageMetadata } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description:
    "Explore Ice Interior luxury interior decoration services for homes, hotels, offices, space planning, renovation styling, and custom interior concepts.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      <section className="border-y border-[var(--line)] bg-surface py-10">
        <div className="luxury-container grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <p className="font-heading text-3xl leading-tight text-charcoal md:text-4xl">
            Every service is designed to make a room feel bright, elegant,
            usable, and beautifully complete.
          </p>
          <p className="text-base leading-8 text-taupe">
            Ice Interior works across private residences, hospitality spaces,
            offices, and refreshed interiors. Whether you need a single-room
            styling direction or a complete decorative concept, the process is
            calm, visual, and detail-led.
          </p>
        </div>
      </section>

      <section id="services-grid" className="section-spacing bg-background">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="Premium Services"
            title="A complete decoration suite for refined spaces."
            description="Select the support level that matches your space, from styling consultation to full decorative transformation."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                description={service.summary}
                icon={service.icon}
                number={service.number}
                title={service.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="Service Details"
            title="From decorative vision to styled reveal."
          />

          <div className="mt-8">
            {services.map((service, index) => (
              <ServiceDetail
                key={service.title}
                alt={service.alt}
                description={service.description}
                image={service.image}
                number={service.number}
                reversed={index % 2 === 1}
                title={service.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Why Choose Ice Interior"
            title="A premium eye for rooms that must feel both composed and alive."
            description="The page stays bright and minimal, but the design work is rich in decisions: scale, texture, color, visual rhythm, and the details that make a room memorable."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {serviceReasons.map((reason) => (
              <FadeIn
                key={reason.title}
                className="border border-[var(--line)] bg-surface p-6"
              >
                <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise">
                  <reason.icon size={20} />
                </span>
                <h3 className="mt-6 font-heading text-2xl text-charcoal">
                  {reason.title}
                </h3>
                <p className="mt-3 leading-7 text-taupe">{reason.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="Process"
            title="Consultation to final reveal, without visual confusion."
            align="center"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {serviceProcess.map((item, index) => (
              <FadeIn
                key={item.step}
                className="relative border border-[var(--line)] bg-background p-6"
              >
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-bronze">
                  0{index + 1}
                </span>
                <h3 className="mt-8 font-heading text-3xl text-charcoal">
                  {item.step}
                </h3>
                <p className="mt-4 leading-7 text-taupe">{item.text}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container">
          <FadeIn className="grid gap-8 overflow-hidden bg-charcoal p-7 text-surface md:p-12 lg:grid-cols-[1fr_0.65fr] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
                Start Your Project
              </p>
              <h2 className="font-heading text-[clamp(2.25rem,9vw,3.75rem)] leading-tight md:text-6xl">
                Let us shape a luxury decoration plan for your space.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-surface/72">
                Send your room type, location, timeline, and current photos if
                available. Ice Interior will guide the next step with clarity.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                href={`https://wa.me/${brand.whatsapp}`}
                className="w-full bg-bronze text-charcoal hover:bg-surface sm:w-auto lg:w-full"
                icon={<WhatsAppIcon size={17} />}
              >
                WhatsApp Consultation
              </Button>
              <Button
                href={`mailto:${brand.email}`}
                variant="secondary"
                className="w-full border-surface/30 text-surface hover:border-bronze hover:text-bronze sm:w-auto lg:w-full"
                icon={<Mail size={17} />}
              >
                Email Ice Interior
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
