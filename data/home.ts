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
    title: "Residential Mastery",
    description:
      "Bespoke environments tailored to your unique narrative, creating sanctuaries of profound calm and aesthetic rigor.",
    image: "/images/home/residential.jpg",
    alt: "Luxurious residential interior detail with sofa and sculptural side table."
  },
  {
    title: "Hospitality Curation",
    description:
      "Elevating guest experiences through immersive, meticulously detailed spatial design for elite hotels and lounges.",
    image: "/images/home/hospitality.jpg",
    alt: "Boutique hotel corridor with dramatic lighting and refined architectural lines."
  },
  {
    title: "Executive Spaces",
    description:
      "Authoritative, focused environments that reflect your enterprise while maintaining enduring elegance.",
    image: "/images/home/executive.jpg",
    alt: "High-end executive office with warm lighting and refined furniture."
  }
];

export const featuredProjects = [
  {
    title: "The Heritage Villa",
    category: "Residential",
    image: "/images/home/heritage-villa.jpg",
    alt: "Luxury villa living room with fireplace and elegant neutral furniture."
  },
  {
    title: "Skyline Penthouse",
    category: "Private Residence",
    image: "/images/home/skyline-penthouse.jpg",
    alt: "Minimalist penthouse dining room with solid wood table."
  },
  {
    title: "Lumina Hotel",
    category: "Hospitality",
    image: "/images/home/lumina-hotel.jpg",
    alt: "Elegant boutique hotel corridor with warm wall sconces."
  }
];

export const reasons = [
  {
    title: "Refined Material Direction",
    description:
      "Warm neutrals, tactile finishes, and soft gold accents are selected with restraint and long-term beauty in mind.",
    icon: Gem
  },
  {
    title: "Personal Decoration Language",
    description:
      "Every room is composed around lifestyle, hosting habits, heirlooms, storage needs, and visual calm.",
    icon: Layers3
  },
  {
    title: "Clear Client Process",
    description:
      "From consultation to styling, each decision is documented so the experience feels polished and predictable.",
    icon: ShieldCheck
  },
  {
    title: "Luxury With Practical Ease",
    description:
      "Beautiful spaces are planned to be lived in, maintained, photographed, and enjoyed every day.",
    icon: Handshake
  }
];

export const testimonials = [
  {
    quote:
      "Ice Interior gave our home the quiet luxury we wanted. Every room now feels warmer, calmer, and more intentional.",
    author: "Amina O.",
    role: "Residential Client"
  },
  {
    quote:
      "The styling direction was elegant without feeling excessive. They understood the exact premium mood we needed.",
    author: "Chuka E.",
    role: "Executive Apartment"
  }
];

export const processHighlights = [
  { value: "01", label: "Consultation" },
  { value: "02", label: "Concept & sourcing" },
  { value: "03", label: "Decoration & styling" }
];

export const heroStats = [
  { icon: Award, label: "Luxury decoration" },
  { icon: Lightbulb, label: "Tailored concepts" }
];
