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
  title: "About",
  description:
    "Learn about Ice Interior, a luxury interior decoration brand transforming homes, hotels, offices, and premium commercial environments into elegant timeless spaces.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <section className="section-spacing bg-background">
        <div className="luxury-container grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
          <FadeIn>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
              The Heritage
            </p>
            <h1 className="font-heading text-[clamp(2.75rem,13vw,4.5rem)] leading-[0.96] text-charcoal md:text-7xl">
              Ancestral Modernity Defined.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-taupe">
              Ice Interior transforms ordinary spaces into elegant, functional,
              and timeless interiors for homes, hotels, offices, and premium
              commercial environments.
            </p>
            <p className="mt-5 max-w-2xl leading-8 text-taupe">
              Our work merges bright contemporary luxury with warm material
              depth, creating interiors that feel personal, poised, and deeply
              curated.
            </p>

            <div className="mt-10 grid gap-4 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
              {aboutStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-4xl text-bronze-dark">{stat.value}</p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-taupe">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="relative">
            <div className="relative aspect-[4/5] overflow-hidden border border-[var(--line)] bg-surface-muted">
              <Image
                src="/images/about/about-hero.jpg"
                alt="Elegant bright luxury living room styled by Ice Interior."
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 hidden bg-surface px-6 py-5 shadow-xl md:block">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-turquoise">
                Ice Interior
              </p>
              <p className="mt-2 font-heading text-3xl text-charcoal">Quiet Grandeur</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-surface md:py-28">
        <div className="luxury-container text-center">
          <FadeIn className="mx-auto max-w-4xl">
            <p className="mb-8 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
              Our Philosophy
            </p>
            <h2 className="font-heading text-[clamp(2.25rem,9vw,3.75rem)] leading-snug md:text-6xl">
              &quot;True luxury lies in the breath of a space, the intentional voids
              that allow quality materials and curated details to resonate.&quot;
            </h2>
            <div className="mx-auto mt-12 h-24 w-px bg-bronze" />
          </FadeIn>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container grid gap-6 lg:grid-cols-[1.28fr_0.72fr]">
          <FadeIn className="relative min-h-[420px] overflow-hidden bg-surface-muted lg:min-h-[680px]">
            <Image
              src="/images/about/philosophy-dining.jpg"
              alt="Open dining interior with sculptural heritage object and gallery lighting."
              fill
              sizes="(min-width: 1024px) 64vw, 100vw"
              className="object-cover"
            />
          </FadeIn>

          <div className="grid gap-6">
            <FadeIn className="relative min-h-[300px] overflow-hidden bg-surface-muted">
              <Image
                src="/images/about/materiality-detail.jpg"
                alt="Close-up of luxury stone and gold material details."
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover"
              />
            </FadeIn>
            <div className="grid gap-4">
              {philosophyCards.map((card) => (
                <FadeIn key={card.title} className="border border-[var(--line)] bg-surface p-6">
                  <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise">
                    <card.icon size={20} />
                  </span>
                  <h3 className="mt-6 font-heading text-3xl text-charcoal">{card.title}</h3>
                  <p className="mt-3 leading-7 text-taupe">{card.description}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing border-y border-[var(--line)] bg-surface">
        <div className="luxury-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Mission & Vision"
            title="A refined decoration studio built around beauty, function, and timeless feeling."
            description="Ice Interior approaches each space as a lived environment, not a showroom. The goal is always elegance that works."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {missionVision.map((item) => (
              <FadeIn key={item.label} className="border border-[var(--line)] bg-background p-7">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-bronze">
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
        <div className="luxury-container grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              eyebrow="Premium Client Experience"
              title="A curated journey from first conversation to final reveal."
              description="The Ice Interior experience is designed to be as seamless and refined as the spaces we create. Every touchpoint is managed with discretion, clarity, and attention to detail."
            />
            <Button href="/contact" className="mt-8" icon={<ArrowRight size={17} />}>
              Commission a Project
            </Button>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-2">
            {standoutReasons.map((reason) => (
              <FadeIn key={reason.title} className="border border-[var(--line)] bg-surface p-6">
                <span className="grid size-11 place-items-center rounded-full bg-cyan-soft text-turquoise">
                  <reason.icon size={20} />
                </span>
                <h3 className="mt-6 font-heading text-2xl text-charcoal">{reason.title}</h3>
                <p className="mt-3 leading-7 text-taupe">{reason.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="luxury-container">
          <FadeIn className="grid gap-8 bg-charcoal p-7 text-surface md:p-12 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
                Brand Message
              </p>
              <h2 className="font-heading text-[clamp(2.25rem,9vw,3.75rem)] leading-tight md:text-6xl">
                Your space should feel beautiful, intentional, and unmistakably yours.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-surface/72">
                Whether it is a home, hotel, office, or commercial interior,
                Ice Interior brings clarity, warmth, and a polished visual
                story to every project.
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
