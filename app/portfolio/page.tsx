import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { brand } from "@/data/brand";
import { featuredProject, transformation } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { createPageMetadata } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "Explore selected Ice Interior luxury residential, hotel, office, commercial, modern luxury, and classic luxury interior projects.",
  path: "/portfolio"
});

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-background">
        <div className="luxury-container section-spacing text-center">
          <FadeIn className="mx-auto max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
              Portfolio
            </p>
            <h1 className="font-heading text-[clamp(2.75rem,13vw,4.5rem)] leading-[0.96] text-charcoal md:text-7xl">
              Selected Works
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-taupe">
              A curated selection of completed luxury spaces for residences,
              hotels, offices, and commercial interiors. Bright, refined,
              image-led work designed around atmosphere and detail.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-surface py-10">
        <div className="luxury-container grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
          <p className="font-heading text-3xl leading-tight text-charcoal md:text-4xl">
            Interiors that feel composed, warm, elegant, and ready to be lived in.
          </p>
          <p className="text-base leading-8 text-taupe">
            Each project balances material softness, visual clarity, decorative
            restraint, and the memorable finishing touches that define Ice
            Interior&apos;s luxury decoration language.
          </p>
        </div>
      </section>

      <PortfolioGallery />

      <section className="section-spacing bg-surface">
        <div className="luxury-container grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <FadeIn className="group relative min-h-[460px] overflow-hidden bg-surface-muted lg:min-h-[640px]">
            <Image
              src={featuredProject.image}
              alt={`${featuredProject.title} featured interior project`}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/72 via-transparent to-transparent" />
          </FadeIn>

          <FadeIn>
            <SectionHeading
              eyebrow="Featured Project"
              title={featuredProject.title}
              description={featuredProject.description}
            />
            <div className="mt-8 grid gap-4 border-y border-[var(--line)] py-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-bronze">
                  Category
                </p>
                <p className="mt-2 text-charcoal">{featuredProject.categoryLabel}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-bronze">
                  Location
                </p>
                <p className="mt-2 text-charcoal">{featuredProject.location}</p>
              </div>
            </div>
            <Button href="/contact" className="mt-8" icon={<ArrowRight size={17} />}>
              Discuss a Similar Project
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="Transformation"
            title="Before and after, from quiet shell to layered luxury."
            description={transformation.description}
            align="center"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <FadeIn className="overflow-hidden border border-[var(--line)] bg-surface">
              <div className="relative aspect-[4/3]">
                <Image
                  src={transformation.beforeImage}
                  alt={`${transformation.title} before`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-taupe">
                  Before
                </p>
                <h3 className="mt-2 font-heading text-3xl text-charcoal">
                  Spatial Potential
                </h3>
              </div>
            </FadeIn>

            <FadeIn className="overflow-hidden border border-[var(--line)] bg-surface">
              <div className="relative aspect-[4/3]">
                <Image
                  src={transformation.afterImage}
                  alt={`${transformation.title} after`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-bronze">
                  After
                </p>
                <h3 className="mt-2 font-heading text-3xl text-charcoal">
                  Finished Atmosphere
                </h3>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="luxury-container">
          <FadeIn className="grid gap-8 bg-charcoal p-7 text-surface md:p-12 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-bronze">
                Your Project Next
              </p>
              <h2 className="font-heading text-[clamp(2.25rem,9vw,3.75rem)] leading-tight md:text-6xl">
                Let Ice Interior shape a visual story for your own space.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-surface/72">
                Share your project type, preferred style, location, and photos.
                We will help define the most elegant next step.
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
                Send Project Brief
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
