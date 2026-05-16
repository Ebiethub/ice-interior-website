import { reasons } from "@/data/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section className="section-spacing bg-surface">
      <div className="luxury-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Luxury decoration with visual discipline and personal warmth."
          description="Every choice is made to support elegance, usability, and the feeling a room should leave behind."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => (
            <FadeIn key={reason.title} className="border border-[var(--line)] bg-background p-6">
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
  );
}
