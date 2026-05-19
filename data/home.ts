import {
  Award,
  Gem,
  Handshake,
  Layers3,
  Lightbulb,
  ShieldCheck
} from "lucide-react";

export const homeServices = [
  {
    title: "Residential Interior Design",
    description:
      "Creating warm, refined homes that enhance everyday living with comfort, balance, and lasting elegance.",
    image: "/images/hero/hero-modern-open-plan-living.jpg",
    alt: "Modern open-plan living interior with warm furniture and clear spatial flow."
  },
  {
    title: "Commercial Space Design",
    description:
      "Designing offices and business spaces that elevate brand identity, productivity, and client experience.",
    image: "/images/contact/contact-warm-lighting-lounge.jpg",
    alt: "Warm lounge interior with statement lighting and refined client-facing atmosphere."
  },
  {
    title: "Space Planning & Styling",
    description:
      "Maximizing functionality, movement, and flow while curating furniture, lighting, and finishes.",
    image: "/images/contact/contact-relaxed-interior-corner.jpg",
    alt: "Relaxed interior corner showing calm furniture placement and flow."
  }
];

export const featuredProjects = [
  {
    title: "Portfolio Project 01",
    category: "Residential",
    image: "/images/hero/hero-soft-neutral-living-dining.jpg",
    alt: "Soft neutral living and dining interior with polished luxury styling."
  },
  {
    title: "Portfolio Project 02",
    category: "Open-plan Living",
    image: "/images/portfolio/portfolio-preview-soft-lounge.jpg",
    alt: "Soft lounge preview with refined residential styling."
  },
  {
    title: "Portfolio Project 03",
    category: "Dining & Lounge",
    image: "/images/portfolio/portfolio-preview-formal-living.jpg",
    alt: "Formal living preview with classic detailing and balanced seating."
  }
];

export const reasons = [
  {
    title: "Premium Finishing Standards",
    description:
      "High-quality workmanship and material choices that elevate beauty, durability, and long-term value.",
    icon: Gem
  },
  {
    title: "Transparent Communication",
    description:
      "Clear, honest, and consistent updates help every client understand the project journey.",
    icon: Layers3
  },
  {
    title: "Structured Project Process",
    description:
      "Organized planning, defined stages, and professional coordination keep each project focused.",
    icon: ShieldCheck
  },
  {
    title: "Detail-Driven Execution",
    description:
      "Precision guides every element, from layout planning to finishing touches.",
    icon: Handshake
  }
];

export const testimonials = [
  {
    quote:
      "We do not simply decorate spaces. We create refined environments that elevate experiences.",
    author: "Ice Interiorr",
    role: "Brand Statement"
  },
  {
    quote:
      "Your space deserves intentional design and refined execution.",
    author: "Ice Interiorr",
    role: "Design Philosophy"
  }
];

export const processHighlights = [
  { value: "01", label: "Consultation" },
  { value: "02", label: "Concept Development" },
  { value: "03", label: "Execution & Handover" }
];

export const heroStats = [
  { icon: Award, label: "Premium finishing" },
  { icon: Lightbulb, label: "Purposeful design" }
];
