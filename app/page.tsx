import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ConsultationCTA } from "@/components/home/ConsultationCTA";
import { FeaturedPortfolio } from "@/components/home/FeaturedPortfolio";
import { HomeHero } from "@/components/home/HomeHero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Luxury Interior Decoration",
  description:
    "Ice Interior creates bright, elegant luxury interiors for homes, hotels, offices, and premium commercial spaces.",
  path: "/"
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <AboutPreview />
      <ServicesPreview />
      <FeaturedPortfolio />
      <WhyChooseUs />
      <Testimonials />
      <ConsultationCTA />
    </>
  );
}
