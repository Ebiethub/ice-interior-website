import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, Mail, MapPin } from "lucide-react";
import {
  availability,
  contactCards,
  contactFaqs,
  consultationHighlights,
  locationCard,
  mapPlaceholder
} from "@/data/contact";
import { brand } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCard } from "@/components/contact/ContactCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { createPageMetadata } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Ice Interiorr",
  description:
    "Contact Ice Interiorr to schedule a private consultation for luxury residential interior design, commercial interior styling, and premium decoration in Nigeria.",
  image: "/images/contact/contact-lounge-consultation-corner.jpg",
  keywords: [
    "contact Ice Interiorr",
    "interior decoration Abuja",
    "interior decoration Lagos",
    "interior decoration Akwa Ibom",
    "premium interior decoration Abuja",
    "luxury interior design Nigeria"
  ],
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <section className="section-spacing bg-background">
        <div className="luxury-container text-center">
          <FadeIn className="mx-auto max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.1em] text-bronze">
              Contact Ice Interiorr
            </p>
            <h1 className="mx-auto max-w-[17rem] text-wrap font-heading text-[clamp(1.85rem,8vw,4rem)] leading-[1.1] text-bronze-dark sm:max-w-3xl">
              Begin your transformation journey.
            </h1>
            <p className="mx-auto mt-6 max-w-[17rem] text-base leading-8 text-taupe sm:max-w-2xl md:text-[1.05rem]">
              Your space deserves intentional design and refined execution.
              Share your vision and let Ice Interiorr bring it to life.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-spacing border-y border-[var(--line)] bg-surface">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="Consultation & Inquiries"
            title="Reach Ice Interiorr through the channel that feels easiest."
            description="Whether you are planning a residential interior, commercial space, layout optimization, styling, sourcing, or supervision, we are ready to understand the space."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {contactCards.map((card) => (
              <ContactCard key={card.title} {...card} />
            ))}
          </div>

          <FadeIn className="luxury-panel mt-5 flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cyan-soft text-turquoise">
                <availability.icon size={20} />
              </span>
              <div>
                <h3 className="font-heading text-2xl text-charcoal">{availability.title}</h3>
                <p className="mt-1 font-medium text-charcoal">{availability.detail}</p>
                <p className="mt-2 max-w-2xl leading-7 text-taupe">{availability.note}</p>
              </div>
            </div>
            <Button href={`https://wa.me/${brand.whatsapp}`} icon={<WhatsAppIcon size={17} />}>
              WhatsApp Now
            </Button>
          </FadeIn>

          <FadeIn className="luxury-panel mt-5 flex items-start gap-4 p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cyan-soft text-turquoise">
              <locationCard.icon size={20} />
            </span>
            <div>
              <h3 className="font-heading text-2xl text-charcoal">{locationCard.title}</h3>
              <p className="mt-1 font-medium text-charcoal">{locationCard.detail}</p>
              <p className="mt-2 max-w-2xl leading-7 text-taupe">{locationCard.note}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <FadeIn>
            <SectionHeading
              eyebrow="Private Consultation"
              title="Tell us about the space you want to transform."
              description="The best inquiries include your project type, location, space goals, budget, timeline, room photos if available, and the feeling you want the interior to create."
            />
            <div className="luxury-panel mt-9 p-6">
              <CalendarDays className="text-bronze" size={26} />
              <h3 className="mt-5 font-heading text-3xl text-charcoal">
                Book a Private Consultation
              </h3>
              <p className="mt-3 leading-7 text-taupe">
                We invite you to a personalized session where we understand
                your needs, style preferences, space goals, and budget.
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-taupe">
                {consultationHighlights.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="size-1.5 rounded-full bg-turquoise" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <ContactForm />
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="luxury-container grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
          <FadeIn className="relative min-h-[300px] overflow-hidden bg-surface-muted md:min-h-[420px] lg:min-h-[500px]">
            <Image
              src="/images/contact/contact-lounge-consultation-corner.jpg"
              alt="Relaxed lounge consultation corner representing Ice Interiorr consultation atmosphere."
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              quality={78}
              className="object-cover"
            />
          </FadeIn>
          <FadeIn>
            <SectionHeading
              eyebrow="Consultation CTA"
              title="Schedule your consultation with Ice Interiorr."
              description="From a single room to a complete residential or commercial environment, we will help you find the most elegant next step."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`https://wa.me/${brand.whatsapp}`} className="w-full sm:w-auto" icon={<WhatsAppIcon size={17} />}>
                Schedule Consultation
              </Button>
              <Button href={`mailto:${brand.email}`} variant="secondary" className="w-full sm:w-auto" icon={<Mail size={17} />}>
                Send Email
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="luxury-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="FAQ"
            title="Helpful answers before your first consultation."
            description="These early details help clients understand what to expect before we shape the full project direction."
          />
          <div className="grid gap-4">
            {contactFaqs.map((faq) => (
              <FadeIn key={faq.question} className="luxury-panel p-6">
                <h3 className="font-heading text-2xl text-charcoal">{faq.question}</h3>
                <p className="mt-3 leading-7 text-taupe">{faq.answer}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="luxury-container">
          <FadeIn className="grid min-h-[300px] place-items-center border border-[var(--line)] bg-background p-6 text-center md:min-h-[340px] md:p-8">
            <span className="grid size-14 place-items-center rounded-full bg-cyan-soft text-turquoise">
              <MapPin size={24} />
            </span>
            <div className="mt-6 max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.1em] text-turquoise-dark">
                Map / Location
              </p>
              <h2 className="font-heading text-3xl text-charcoal md:text-4xl">{mapPlaceholder.title}</h2>
              <p className="mt-4 leading-8 text-taupe">{mapPlaceholder.description}</p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
