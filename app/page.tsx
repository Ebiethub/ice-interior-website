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
  title: "Luxury Interior Design Nigeria",
  description:
    "Ice Interiorr creates luxury interior design and premium interior decoration in Nigeria for refined residential and commercial spaces.",
  keywords: [
    "Ice Interiorr",
    "luxury interior design Nigeria",
    "interior decoration Nigeria",
    "interior decoration Abuja",
    "interior decoration Lagos",
    "interior decoration Akwa Ibom",
    "luxury home design Nigeria"
  ],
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
