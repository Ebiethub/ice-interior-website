import type { Metadata } from "next";

export const siteConfig = {
  name: "Ice Interior",
  service: "Luxury Interior Decoration",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://iceinterior.com",
  description:
    "Ice Interior creates elegant, functional, and timeless luxury interiors for homes, hotels, offices, and premium commercial spaces.",
  ogImage: "/branding/Logo.jpg"
};

type PageMetadataOptions = {
  description: string;
  path?: string;
  title: string;
};

export function createPageMetadata({
  description,
  path = "/",
  title
}: PageMetadataOptions): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const imageUrl = new URL(siteConfig.ogImage, siteConfig.url).toString();

  return {
    title,
    description,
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
          width: 960,
          height: 960,
          alt: `${siteConfig.name} logo`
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
