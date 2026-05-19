import { Quote } from "lucide-react";
import { testimonials } from "@/data/home";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section className="section-spacing bg-background">
      <div className="luxury-container">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow="Brand Statements"
            title="Function first. Beauty always. Detail defines the difference."
            align="center"
          />
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <FadeIn
              key={testimonial.role}
              className={`relative overflow-hidden border border-[var(--line)] bg-surface/76 p-7 shadow-[var(--shadow-soft)] md:p-9 ${
                index === 0 ? "md:translate-y-6" : ""
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-turquoise via-bronze to-transparent" />
              <Quote className="text-turquoise-dark" size={28} />
              <p className="mt-6 font-heading text-2xl leading-snug text-bronze-dark md:text-[2rem]">
                &quot;{testimonial.quote}&quot;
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
