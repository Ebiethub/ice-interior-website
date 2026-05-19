import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { BrowserApiGuards } from "@/components/layout/BrowserApiGuards";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { siteConfig } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.name} | ${siteConfig.service}`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Interior Design",
  icons: {
    icon: siteConfig.logo,
    apple: siteConfig.logo
  },
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.service}`,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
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
    title: `${siteConfig.name} | ${siteConfig.service}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: new URL(siteConfig.logo, siteConfig.url).toString(),
        image: new URL(siteConfig.ogImage, siteConfig.url).toString(),
        email: siteConfig.email,
        telephone: siteConfig.phone,
        sameAs: [siteConfig.instagram]
      },
      {
        "@type": ["LocalBusiness", "InteriorDesignService"],
        "@id": `${siteConfig.url}/#localbusiness`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: new URL(siteConfig.logo, siteConfig.url).toString(),
        image: new URL(siteConfig.ogImage, siteConfig.url).toString(),
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        areaServed: siteConfig.locations,
        address: {
          "@type": "PostalAddress",
          addressCountry: "NG",
          addressRegion: "Abuja, Lagos and Akwa Ibom State"
        },
        serviceType: [
          "Luxury interior decoration",
          "Residential interior design",
          "Commercial interior design",
          "Space planning",
          "Interior styling"
        ],
        sameAs: [siteConfig.instagram],
        parentOrganization: {
          "@id": `${siteConfig.url}/#organization`
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable}`}
    >
      <head>
        <BrowserApiGuards />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c")
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background text-foreground antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-3 focus:text-surface"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
