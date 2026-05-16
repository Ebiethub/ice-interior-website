import Image from "next/image";
import { homeServices } from "@/data/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesPreview() {
  return (
    <section className="section-spacing bg-surface">
      <div className="luxury-container">
        <SectionHeading
          eyebrow="Curated Disciplines"
          title="Decoration services shaped for homes, hotels, and executive rooms."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {homeServices.map((service, index) => (
            <FadeIn
              key={service.title}
              className="group"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-6 font-heading text-3xl text-charcoal transition group-hover:text-bronze-dark">
                {service.title}
              </h3>
              <p className="mt-3 leading-7 text-taupe">{service.description}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
