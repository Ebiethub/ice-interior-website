import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processHighlights } from "@/data/home";

export function AboutPreview() {
  return (
    <section className="section-spacing bg-background">
      <div className="luxury-container grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <FadeIn className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
            <Image
              src="/images/home/residential.jpg"
              alt="Soft luxury living area detail with refined residential styling."
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-5 hidden w-52 bg-surface p-5 shadow-xl md:block">
            <p className="font-heading text-3xl text-charcoal">Warm. Clear. Personal.</p>
          </div>
        </FadeIn>

        <FadeIn>
          <SectionHeading
            eyebrow="About Ice Interior"
            title="A bright luxury decoration studio for deeply personal spaces."
            description="Ice Interior creates refined environments with soft neutrals, elegant textures, thoughtful lighting, and a signature cyan-and-gold brand energy."
          />
          <p className="mt-6 max-w-2xl leading-8 text-taupe">
            The work is minimal without feeling cold, premium without becoming
            heavy, and expressive without distracting from the beauty of the
            interior itself.
          </p>

          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {processHighlights.map((item) => (
              <div key={item.value} className="border border-[var(--line)] bg-surface p-5">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-bronze">
                  {item.value}
                </p>
                <p className="mt-3 font-medium text-charcoal">{item.label}</p>
              </div>
            ))}
          </div>

          <a
            href="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-turquoise"
          >
            Learn the studio story
            <ArrowUpRight size={16} />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
