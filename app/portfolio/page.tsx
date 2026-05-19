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
  title: "Luxury Interior Portfolio",
  description:
    "Explore the Ice Interiorr luxury interior portfolio featuring refined residential interiors, commercial styling, modern luxury spaces, and premium finishing.",
  image: featuredProject.image,
  keywords: [
    "Ice Interiorr portfolio",
    "luxury interior design Nigeria",
    "interior decoration Nigeria",
    "modern luxury interiors",
    "residential interior design Nigeria",
    "commercial interior design",
    "luxury home design Nigeria"
  ],
  path: "/portfolio"
});

export default function PortfolioPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-background">
        <div className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-surface via-background to-background" />
        <div className="luxury-container grid min-h-[600px] items-center gap-10 py-14 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <FadeIn className="lg:pr-8">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.1em] text-bronze">
              Portfolio
            </p>
            <h1 className="text-wrap font-heading text-[clamp(1.85rem,8vw,4rem)] leading-[1.1] text-bronze-dark">
              Refined interiors, thoughtfully presented.
            </h1>
            <p className="mt-6 max-w-[17rem] text-base leading-8 text-taupe sm:max-w-2xl md:text-[1.05rem]">
              A curated selection of luxury residential and commercial spaces,
              shown with minimal captions, premium spacing, and a focus on
              atmosphere, function, and detail.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="#portfolio-gallery" className="w-full sm:w-auto" icon={<ArrowRight size={17} />}>
                Explore Gallery
              </Button>
              <Button href="/contact" variant="secondary" className="w-full sm:w-auto">
                Commission a Project
              </Button>
            </div>
          </FadeIn>

          <FadeIn className="relative lg:pl-8">
            <div className="absolute -left-1 top-12 hidden h-[70%] w-px bg-gradient-to-b from-transparent via-bronze/45 to-transparent lg:block" />
            <div className="luxury-image-frame group relative aspect-[4/5] overflow-hidden">
              <Image
                src={featuredProject.image}
                alt={`${featuredProject.title} luxury portfolio hero interior`}
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                quality={84}
                className="object-cover transition duration-700 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-surface md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-cyan-soft">
                  Featured Showcase
                </p>
                <p className="mt-3 font-heading text-3xl leading-tight">
                  {featuredProject.title}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-surface py-10">
        <div className="luxury-container grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
          <p className="border-l border-bronze/35 pl-5 font-heading text-3xl leading-tight text-bronze-dark md:text-4xl">
            Interiors that feel composed, warm, elegant, and ready to be lived in.
          </p>
          <p className="text-base leading-8 text-taupe">
            Each project balances beauty, purpose, comfort, and lasting appeal,
            reflecting Ice Interiorr&apos;s commitment to creativity,
            professionalism, and exceptional finishing.
          </p>
        </div>
      </section>

      <div id="portfolio-gallery">
        <PortfolioGallery />
      </div>

      <section className="section-spacing bg-surface">
        <div className="luxury-container grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <FadeIn className="luxury-image-frame group relative min-h-[340px] overflow-hidden md:min-h-[440px] lg:min-h-[580px]">
            <Image
              src={featuredProject.image}
              alt={`${featuredProject.title} featured interior project`}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={80}
              className="object-cover transition duration-700 group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/66 via-transparent to-transparent" />
          </FadeIn>

          <FadeIn className="lg:border-l lg:border-bronze/30 lg:pl-8">
            <SectionHeading
              eyebrow="Featured Project"
              title={featuredProject.title}
              description={featuredProject.description}
            />
            <div className="mt-8 grid gap-4 border-y border-[var(--line)] py-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-turquoise-dark">
                  Category
                </p>
                <p className="mt-2 text-charcoal">{featuredProject.categoryLabel}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-turquoise-dark">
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
            <FadeIn className="group overflow-hidden border border-[var(--line)] bg-surface shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={transformation.beforeImage}
                  alt={`${transformation.title} before`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={78}
                  className="object-cover transition duration-700 group-hover:scale-[1.035]"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-taupe">
                  Before
                </p>
                <h3 className="mt-2 font-heading text-3xl text-charcoal">
                  Spatial Potential
                </h3>
              </div>
            </FadeIn>

            <FadeIn className="group overflow-hidden border border-[var(--line)] bg-surface shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-luxury)] md:translate-y-8">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={transformation.afterImage}
                  alt={`${transformation.title} after`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={78}
                  className="object-cover transition duration-700 group-hover:scale-[1.035]"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-turquoise-dark">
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
          <FadeIn className="relative isolate grid gap-8 overflow-hidden bg-charcoal p-7 text-surface shadow-[var(--shadow-luxury)] md:p-12 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <Image
              src="/images/portfolio/portfolio-double-height-feature-wall-15.jpg"
              alt="Luxury double-height portfolio interior used as a consultation backdrop."
              fill
              sizes="100vw"
              quality={78}
              className="-z-20 object-cover opacity-[0.22]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/92 to-charcoal/62" />
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-bronze">
                Your Project Next
              </p>
              <h2 className="font-heading text-[clamp(1.9rem,5.2vw,3rem)] leading-tight">
                Let Ice Interiorr shape a visual story for your own space.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-surface/72">
                Share your project type, preferred style, location, and photos.
                We will help define the most elegant next step.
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
                Send Project Brief
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
