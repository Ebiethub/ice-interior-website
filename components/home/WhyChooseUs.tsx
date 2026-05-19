import { reasons } from "@/data/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section className="section-spacing bg-surface">
      <div className="luxury-container grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <SectionHeading
            eyebrow="Why Choose Ice Interiorr"
            title="Premium standards, structured delivery, and detail-driven execution."
            description="Every decision is made to support elegance, usability, communication, and the feeling a room should leave behind."
          />
          <div className="mt-8 hidden max-w-sm border-l border-bronze/35 pl-6 font-heading text-2xl leading-snug text-bronze-dark lg:block">
            Refined design is quiet confidence: thoughtful, useful, and precise.
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => (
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
  );
}
