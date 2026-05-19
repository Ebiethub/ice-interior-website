import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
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
  title: "Interior Design Services",
  description:
    "Explore Ice Interiorr services for residential interior design, commercial interior styling, space planning, 3D visualization, sourcing, and project supervision in Nigeria.",
  image: "/images/services/service-luxury-lounge-design.jpg",
  keywords: [
    "interior decoration Nigeria",
    "interior decoration Abuja",
    "interior decoration Lagos",
    "interior decoration Akwa Ibom",
    "residential interior design Nigeria",
    "commercial interior design",
    "space planning Nigeria",
    "luxury home design Nigeria"
  ],
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      <section className="border-y border-[var(--line)] bg-surface py-10">
        <div className="luxury-container grid gap-6 md:grid-cols-[0.78fr_1.22fr] md:items-center">
          <p className="border-l border-bronze/35 pl-5 font-heading text-3xl leading-tight text-bronze-dark md:text-4xl">
            Every service is designed to balance beauty, purpose, comfort, and
            lasting appeal.
          </p>
          <p className="text-base leading-8 text-taupe">
            Ice Interiorr works across residential and commercial spaces,
            helping each client move from untapped potential to cohesive,
            functional, and refined design.
          </p>
        </div>
      </section>

      <section id="services-grid" className="section-spacing bg-background">
        <div className="luxury-container">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1fr] lg:items-end">
            <SectionHeading
              eyebrow="Premium Services"
              title="A complete interior solution for refined spaces."
              description="Select the support level that matches your space, from layout optimization and styling to concept development and supervision."
            />
            <p className="max-w-2xl leading-8 text-taupe lg:justify-self-end">
              The service structure is intentionally broad, giving each client
              the right level of creative direction, practical planning, and
              site supervision for a refined result.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <div key={service.title} className={index % 2 === 1 ? "xl:translate-y-8" : ""}>
                <ServiceCard
                  description={service.summary}
                  icon={service.icon}
                  number={service.number}
                  title={service.title}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="Service Details"
            title="From interior vision to refined execution."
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
        <div className="luxury-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Why Choose Ice Interiorr"
            title="Premium finishing, transparent communication, and reliable delivery."
            description="Our work is structured around high-quality standards, clear updates, organized planning, efficient timelines, and precise execution."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {serviceReasons.map((reason, index) => (
              <FadeIn
                key={reason.title}
                className={`luxury-panel p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] ${
                  index === 1 ? "md:translate-y-8" : ""
                }`}
              >
                <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise-dark ring-1 ring-turquoise/20">
                  <reason.icon size={20} />
                </span>
                <h3 className="mt-6 font-heading text-2xl text-bronze-dark">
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
            title="Consultation to final handover, with clarity at every stage."
            align="center"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {serviceProcess.map((item, index) => (
              <FadeIn
                key={item.step}
                className={`relative overflow-hidden border border-[var(--line)] bg-background shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] ${
                  index % 2 === 1 ? "xl:translate-y-8" : ""
                }`}
              >
                <div className="relative aspect-[4/3] bg-surface-muted">
                  <Image
                    src={item.image}
                    alt={`${item.step} process image`}
                    fill
                    sizes="(min-width: 1280px) 20vw, (min-width: 768px) 50vw, 100vw"
                    quality={76}
                    className="object-cover transition duration-700 hover:scale-[1.035]"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-bronze">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 font-heading text-2xl leading-tight text-charcoal">
                    {item.step}
                  </h3>
                  <p className="mt-4 leading-7 text-taupe">{item.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container">
          <FadeIn className="relative isolate grid gap-8 overflow-hidden bg-charcoal p-7 text-surface shadow-[var(--shadow-luxury)] md:p-12 lg:grid-cols-[1fr_0.65fr] lg:items-center">
            <Image
              src="/images/services/service-luxury-dining-living.jpg"
              alt="Luxury dining and living interior used as an inquiry backdrop."
              fill
              sizes="100vw"
              quality={78}
              className="-z-20 object-cover opacity-[0.24]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/92 to-charcoal/60" />
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-bronze">
                Schedule Your Consultation
              </p>
              <h2 className="font-heading text-[clamp(1.9rem,5.2vw,3rem)] leading-tight">
                Begin your transformation journey with Ice Interiorr.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-surface/72">
                Send your project type, location, timeline, and current photos
                if available. We will guide the next step with clarity.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                href={`https://wa.me/${brand.whatsapp}`}
                className="w-full sm:w-auto lg:w-full"
                icon={<WhatsAppIcon size={17} />}
              >
                WhatsApp Consultation
              </Button>
              <Button
                href={`mailto:${brand.email}`}
                variant="secondary"
                className="w-full border-surface/30 bg-surface/10 text-surface backdrop-blur-md hover:border-bronze hover:text-bronze sm:w-auto lg:w-full"
                icon={<Mail size={17} />}
              >
                Email Ice Interiorr
              </Button>
              <Button
                href="/portfolio"
                variant="secondary"
                className="w-full border-surface/30 bg-surface/10 text-surface backdrop-blur-md hover:border-turquoise hover:text-turquoise sm:w-auto lg:w-full"
                icon={<ArrowRight size={17} />}
              >
                View Portfolio
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
