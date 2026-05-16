import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/home";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedPortfolio() {
  const [feature, ...sideProjects] = featuredProjects;

  return (
    <section className="section-spacing bg-background">
      <div className="luxury-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected Works"
            title="Image-led interiors with atmosphere, proportion, and calm."
          />
          <Button href="/portfolio" variant="secondary" icon={<ArrowRight size={17} />}>
            View All Projects
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.45fr_0.8fr]">
          <FadeIn className="group relative min-h-[420px] overflow-hidden bg-surface-muted lg:min-h-[620px]">
            <Image
              src={feature.image}
              alt={feature.alt}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <ProjectOverlay title={feature.title} category={feature.category} large />
          </FadeIn>

          <div className="grid gap-6">
            {sideProjects.map((project) => (
              <FadeIn
                key={project.title}
                className="group relative min-h-[300px] overflow-hidden bg-surface-muted"
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <ProjectOverlay title={project.title} category={project.category} />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectOverlay({
  category,
  large = false,
  title
}: {
  category: string;
  large?: boolean;
  title: string;
}) {
  return (
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/96 via-background/72 to-transparent p-6 md:p-8">
      <span className="inline-flex bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-taupe">
        {category}
      </span>
      <h3
        className={`mt-3 font-heading leading-tight text-charcoal ${
          large ? "text-4xl md:text-5xl" : "text-3xl"
        }`}
      >
        {title}
      </h3>
    </div>
  );
}
