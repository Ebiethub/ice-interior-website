import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { aboutStats, missionVision, philosophyCards, standoutReasons } from "@/data/about";
import { brand } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = createPageMetadata({
  title: "About Ice Interiorr",
  description:
    "Learn about Ice Interiorr, a luxury interior decoration studio in Nigeria creating sophisticated residential and commercial interiors with premium finishing.",
  image: "/images/about/about-luxury-materials-lounge.jpg",
  keywords: [
    "Ice Interiorr",
    "luxury interior design Nigeria",
    "interior decoration Nigeria",
    "interior decoration Abuja",
    "interior decoration Lagos",
    "interior decoration Akwa Ibom"
  ],
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-background">
        <div className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-surface via-background to-background" />
        <div className="luxury-container grid min-h-[600px] items-center gap-10 py-14 md:py-16 lg:grid-cols-[0.94fr_1.06fr] lg:py-20">
          <FadeIn className="lg:pr-8">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.1em] text-bronze">
              Who We Are
            </p>
            <h1 className="text-wrap font-heading text-[clamp(1.85rem,8vw,4rem)] leading-[1.1] text-bronze-dark">
              Intentional interiors that leave lasting impressions.
            </h1>
            <p className="mt-6 max-w-[17rem] text-base leading-8 text-taupe sm:max-w-2xl md:text-[1.05rem]">
              Ice Interiorr was founded with a clear vision: to transform
              ordinary spaces into intentional, harmonious environments.
            </p>
            <p className="mt-5 max-w-[17rem] leading-8 text-taupe sm:max-w-2xl">
              Our journey began from a deep appreciation for structure,
              balance, and thoughtful finishing. Today, we provide professional
              interior decoration solutions tailored to each client&apos;s lifestyle,
              vision, and budget.
            </p>

            <div className="mt-10 grid gap-4 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="border-l border-bronze/30 pl-4">
                  <p className="font-heading text-3xl text-bronze-dark md:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-taupe">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="relative lg:pl-8">
            <div className="absolute -left-1 top-12 hidden h-[70%] w-px bg-gradient-to-b from-transparent via-bronze/45 to-transparent lg:block" />
            <div className="luxury-image-frame relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/about/about-luxury-materials-lounge.jpg"
                alt="Refined luxury lounge with sculptural seating, calm materials, and elegant spatial flow."
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={84}
                className="object-cover"
              />
            </div>
            <div className="luxury-panel absolute -bottom-6 left-6 hidden max-w-xs px-6 py-5 md:block">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-turquoise-dark">
                Ice Interiorr
              </p>
              <p className="mt-2 font-heading text-3xl text-charcoal">Refined Purpose</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-charcoal py-14 text-surface md:py-16 lg:py-20">
        <div className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(90deg,rgba(246,241,232,0.22)_1px,transparent_1px),linear-gradient(180deg,rgba(246,241,232,0.14)_1px,transparent_1px)] [background-size:86px_86px]" />
        <div className="luxury-container">
          <FadeIn className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.36fr_1fr] lg:items-start">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-bronze">
              Design Philosophy
            </p>
            <div>
              <h2 className="font-heading text-[clamp(1.95rem,5.2vw,3rem)] leading-snug">
                &quot;Function first. Beauty always. Detail defines the difference.&quot;
              </h2>
              <p className="mt-8 max-w-3xl leading-8 text-surface/72">
                Every space should be practical, comfortable, visually balanced,
                and deeply reflective of the client&apos;s personality. Trends evolve,
                but timeless design endures.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
          <FadeIn className="luxury-image-frame relative min-h-[340px] overflow-hidden md:min-h-[420px] lg:min-h-[600px]">
            <Image
              src="/images/about/about-elegant-lounge-library.jpg"
              alt="Elegant lounge and library interior styled by Ice Interiorr."
              fill
              sizes="(min-width: 1024px) 64vw, 100vw"
              quality={78}
              className="object-cover"
            />
          </FadeIn>

          <div className="grid gap-6">
            <FadeIn className="luxury-image-frame relative min-h-[260px] overflow-hidden md:min-h-[300px] lg:translate-y-10">
              <Image
                src="/images/about/about-classic-sofa-styling.jpg"
                alt="Classic sofa styling with balanced details and refined wall treatment."
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                quality={78}
                className="object-cover"
              />
            </FadeIn>
            <div className="grid gap-4 lg:-translate-y-4">
              {philosophyCards.map((card, index) => (
                <FadeIn
                  key={card.title}
                  className={`luxury-panel p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] ${
                    index === 1 ? "lg:ml-8" : ""
                  }`}
                >
                  <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise-dark ring-1 ring-turquoise/20">
                    <card.icon size={20} />
                  </span>
                  <h3 className="mt-6 font-heading text-3xl text-bronze-dark">{card.title}</h3>
                  <p className="mt-3 leading-7 text-taupe">{card.description}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing border-y border-[var(--line)] bg-surface">
        <div className="luxury-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Mission & Vision"
            title="A refined interior decoration brand built around creativity and exceptional finishing."
            description="Ice Interiorr approaches each space as a lived environment, not a showroom. The goal is always elegance that works."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {missionVision.map((item, index) => (
              <FadeIn
                key={item.label}
                className={`relative overflow-hidden border border-[var(--line)] bg-background p-7 shadow-[var(--shadow-soft)] ${
                  index === 1 ? "md:translate-y-8" : ""
                }`}
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-turquoise via-bronze to-transparent" />
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-turquoise-dark">
                  {item.label}
                </p>
                <p className="mt-5 font-heading text-2xl leading-snug text-charcoal">
                  {item.text}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container grid items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              eyebrow="Premium Client Experience"
              title="A structured journey from consultation to final styling."
              description="The Ice Interiorr experience is organized around consultation, concept development, approval, execution, supervision, and refined handover."
            />
            <Button href="/contact" className="mt-8" icon={<ArrowRight size={17} />}>
              Commission a Project
            </Button>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-2">
            {standoutReasons.map((reason, index) => (
              <FadeIn
                key={reason.title}
                className={`luxury-panel p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] ${
                  index % 2 === 1 ? "lg:translate-y-8" : ""
                }`}
              >
                <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise-dark ring-1 ring-turquoise/20">
                  <reason.icon size={20} />
                </span>
                <h3 className="mt-6 font-heading text-2xl text-bronze-dark">{reason.title}</h3>
                <p className="mt-3 leading-7 text-taupe">{reason.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="luxury-container">
          <FadeIn className="relative isolate grid gap-8 overflow-hidden bg-charcoal p-7 text-surface shadow-[var(--shadow-luxury)] md:p-12 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <Image
              src="/images/about/about-luxury-materials-lounge.jpg"
              alt="Luxury material lounge detail used as a warm consultation backdrop."
              fill
              sizes="100vw"
              quality={78}
              className="-z-20 object-cover opacity-[0.22]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/92 to-charcoal/62" />
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-bronze">
                Final Brand Statement
              </p>
              <h2 className="font-heading text-[clamp(1.9rem,5.2vw,3rem)] leading-tight">
                We create refined environments that elevate experiences.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-surface/72">
                Your space deserves intentional design and refined execution.
                Book a private consultation today and let Ice Interiorr bring
                your vision to life.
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
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
