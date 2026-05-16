export const portfolioCategories = [
  "All Projects",
  "Residential",
  "Hotels",
  "Offices",
  "Commercial",
  "Modern Luxury",
  "Classic Luxury"
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export type PortfolioItem = {
  categories: PortfolioCategory[];
  categoryLabel: string;
  description: string;
  featured?: boolean;
  image: string;
  location: string;
  span?: "large" | "medium" | "tall" | "wide";
  title: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    title: "Villa L'Aura",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Modern Luxury"],
    location: "Ikoyi, Lagos",
    description:
      "A warm modern residence layered with sculptural seating, polished metals, soft lighting, and a deeply refined neutral palette.",
    image: "/images/portfolio/villa-laura.jpg",
    span: "large",
    featured: true
  },
  {
    title: "The Heritage Suite",
    categoryLabel: "Hotels / Classic Luxury",
    categories: ["Hotels", "Classic Luxury"],
    location: "Victoria Island, Lagos",
    description:
      "A calm hospitality suite with crisp bedding, charcoal architectural lines, and restrained luxury styling.",
    image: "/images/portfolio/heritage-suite.jpg",
    span: "tall"
  },
  {
    title: "Apex Financial HQ",
    categoryLabel: "Offices / Commercial",
    categories: ["Offices", "Commercial"],
    location: "Abuja",
    description:
      "An executive workplace designed with city views, strong silhouettes, warm lighting, and quiet visual authority.",
    image: "/images/portfolio/apex-financial-hq.jpg",
    span: "medium"
  },
  {
    title: "Maison Blanche",
    categoryLabel: "Residential / Classic Luxury",
    categories: ["Residential", "Classic Luxury"],
    location: "Lekki Phase 1",
    description:
      "A dining room concept built around soft plaster textures, graceful seating, and a delicate statement chandelier.",
    image: "/images/portfolio/maison-blanche.jpg",
    span: "medium"
  },
  {
    title: "Gallery House",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Modern Luxury"],
    location: "Banana Island",
    description:
      "A light-filled gallery-style home with clean architecture, edited furnishings, and an art-forward interior language.",
    image: "/images/portfolio/gallery-house.jpg",
    span: "wide"
  },
  {
    title: "Lumina Hotel Corridor",
    categoryLabel: "Hotels / Modern Luxury",
    categories: ["Hotels", "Modern Luxury"],
    location: "Lagos Mainland",
    description:
      "A hospitality corridor with warm wall lighting, textured surfaces, and an intimate boutique-hotel atmosphere.",
    image: "/images/home/lumina-hotel.jpg",
    span: "medium"
  },
  {
    title: "Skyline Penthouse",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Modern Luxury"],
    location: "Eko Atlantic",
    description:
      "A penthouse dining space with sculptural lighting, organic timber, and a bright minimalist luxury mood.",
    image: "/images/home/skyline-penthouse.jpg",
    span: "medium"
  },
  {
    title: "Executive Atelier",
    categoryLabel: "Offices / Classic Luxury",
    categories: ["Offices", "Classic Luxury"],
    location: "Port Harcourt",
    description:
      "A polished executive office concept balancing dark accents, warm neutrals, and quietly impressive detail.",
    image: "/images/services/office-interior-decoration.jpg",
    span: "tall"
  }
];

export const featuredProject = portfolioItems[0];

export const transformation = {
  title: "Soft Beige Living Room Refresh",
  location: "Lagos Residence",
  beforeImage: "/images/services/space-planning.jpg",
  afterImage: "/images/home/heritage-villa.jpg",
  description:
    "A spatial refresh that moves from bare architectural calm to a fully layered luxury room with furniture, light, texture, and finishing details."
};
