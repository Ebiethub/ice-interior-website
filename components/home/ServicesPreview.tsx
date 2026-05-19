import Image from "next/image";
import { homeServices } from "@/data/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesPreview() {
  return (
    <section className="section-spacing bg-surface">
      <div className="luxury-container">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Services Snapshot"
            title="Interior solutions tailored to lifestyle, taste, and budget."
          />
          <p className="max-w-2xl leading-8 text-taupe lg:justify-self-end">
            Each service is shaped around how the space should feel, how it
            should function, and how beautifully it should hold up in daily use.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.12fr_0.94fr_0.94fr]">
          {homeServices.map((service, index) => (
            <FadeIn
              key={service.title}
              className={`group ${index === 0 ? "lg:pt-10" : index === 1 ? "lg:pb-10" : "lg:pt-2"}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="luxury-image-frame relative aspect-[4/5] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  quality={78}
                  className="object-cover transition duration-700 group-hover:scale-[1.035]"
                />
                <span className="absolute left-4 top-4 bg-charcoal/72 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-surface backdrop-blur-md">
                  0{index + 1}
                </span>
              </div>
              <div className="mt-5 border-l border-bronze/30 pl-5">
                <h3 className="font-heading text-2xl text-charcoal transition group-hover:text-bronze-dark md:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-3 leading-7 text-taupe">{service.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
