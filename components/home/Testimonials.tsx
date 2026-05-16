import { Quote } from "lucide-react";
import { testimonials } from "@/data/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section className="section-spacing bg-background">
      <div className="luxury-container">
        <SectionHeading
          eyebrow="Client Notes"
          title="The feeling is polished, calm, and unmistakably personal."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <FadeIn
              key={testimonial.author}
              className="border border-[var(--line)] bg-surface p-7 md:p-9"
            >
              <Quote className="text-bronze" size={28} />
              <p className="mt-6 font-heading text-2xl leading-snug text-charcoal md:text-3xl">
                “{testimonial.quote}”
              </p>
              <div className="mt-7 border-t border-[var(--line)] pt-5">
                <p className="font-semibold text-charcoal">{testimonial.author}</p>
                <p className="mt-1 text-sm text-taupe">{testimonial.role}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
