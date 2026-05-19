type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-turquoise-dark">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-wrap font-heading text-[clamp(1.55rem,7vw,3rem)] leading-[1.14] text-bronze-dark">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-[0.97rem] leading-8 text-taupe md:text-base lg:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
