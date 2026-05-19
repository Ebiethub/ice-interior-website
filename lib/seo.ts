import type { Metadata } from "next";

export const siteConfig = {
  name: "Ice Interiorr",
  service: "Interior Decoration & Styling",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://iceinteriorr.com",
  phone: "+234 704 764 3172",
  email: "iceinteriorz@gmail.com",
  instagram: "https://www.instagram.com/iceinteriorr/",
  locations: ["Abuja", "Lagos", "Akwa Ibom State", "Nigeria"],
  description:
    "Ice Interiorr is a luxury interior decoration studio in Nigeria creating refined residential and commercial interiors with elegance, purpose, and precision.",
  ogImage: "/images/hero/hero-double-height-luxury-living.jpg",
  logo: "/branding/logo.png",
  keywords: [
    "Ice Interiorr",
    "interior decoration Nigeria",
    "luxury interior design Nigeria",
    "interior decoration Abuja",
    "interior decoration Lagos",
    "interior decoration Akwa Ibom",
    "residential interior design Nigeria",
    "commercial interior design",
    "space planning Nigeria",
    "luxury home design Nigeria",
    "premium interior decoration Abuja",
    "modern luxury interiors"
  ]
};

type PageMetadataOptions = {
  description: string;
  image?: string;
  keywords?: string[];
  path?: string;
  title: string;
};

export function createPageMetadata({
  description,
  image = siteConfig.ogImage,
  keywords = [],
  path = "/",
  title
}: PageMetadataOptions): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const imageUrl = new URL(image, siteConfig.url).toString();
  const pageKeywords = [...new Set([...siteConfig.keywords, ...keywords])];

  return {
    title,
    description,
    keywords: pageKeywords,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} luxury interior design showcase`
        }
      ],
      locale: "en_US",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [imageUrl]
    }
  };
}
