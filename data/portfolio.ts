export const portfolioCategories = [
  "All Projects",
  "Residential",
  "Commercial",
  "Styling",
  "Space Planning",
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
    title: "Portfolio Project 01",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Styling", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A refined residential interior composed with warmth, function, and polished finishing.",
    image: "/images/portfolio/portfolio-warm-modern-living-03.jpg",
    span: "large",
    featured: true
  },
  {
    title: "Portfolio Project 02",
    categoryLabel: "Residential / Classic Luxury",
    categories: ["Residential", "Styling", "Classic Luxury"],
    location: "Nigeria",
    description:
      "A luxury sitting room with layered textures, considered lighting, and a composed atmosphere.",
    image: "/images/portfolio/portfolio-luxury-sitting-room-02.jpg",
    span: "tall"
  },
  {
    title: "Portfolio Project 03",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Space Planning", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A warm modern living space designed for comfort, hosting, and everyday elegance.",
    image: "/images/portfolio/portfolio-soft-dining-lounge-01.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 04",
    categoryLabel: "Residential / Classic Luxury",
    categories: ["Residential", "Styling", "Classic Luxury"],
    location: "Nigeria",
    description:
      "A formal lounge with balanced proportions, soft neutrals, and refined decorative detail.",
    image: "/images/portfolio/portfolio-formal-lounge-04.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 05",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Space Planning", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A neutral lounge shaped with intentional design, calm styling, and functional elegance.",
    image: "/images/portfolio/portfolio-neutral-lounge-05.jpg",
    span: "wide"
  },
  {
    title: "Portfolio Project 06",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Space Planning", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A clean TV lounge with a quiet palette, clear layout, and comfortable flow.",
    image: "/images/portfolio/portfolio-tv-lounge-06.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 07",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Styling", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A bright living room with purposeful furniture placement and refined visual balance.",
    image: "/images/portfolio/portfolio-bright-living-room-07.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 08",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Styling", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A contemporary interior arranged for warmth, comfort, and memorable daily use.",
    image: "/images/portfolio/portfolio-contemporary-living-08.jpg",
    span: "tall"
  },
  {
    title: "Portfolio Project 09",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Styling", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A light-filled apartment interior with soft tones, greenery, and cohesive styling.",
    image: "/images/portfolio/portfolio-light-filled-apartment-09.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 10",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Styling", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A blue-accent living space with balanced color, calm lines, and refined finishes.",
    image: "/images/portfolio/portfolio-blue-accent-living-10.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 11",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Space Planning", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A minimal neutral lounge planned for comfort, flow, and timeless appeal.",
    image: "/images/portfolio/portfolio-minimal-neutral-lounge-11.jpg",
    span: "wide"
  },
  {
    title: "Portfolio Project 12",
    categoryLabel: "Commercial / Modern Luxury",
    categories: ["Commercial", "Space Planning", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A grey dining and kitchen setting with controlled material contrast and clean planning.",
    image: "/images/portfolio/portfolio-grey-dining-kitchen-12.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 13",
    categoryLabel: "Commercial / Modern Luxury",
    categories: ["Commercial", "Styling", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A minimal dining view with refined lighting and a clear sense of spatial order.",
    image: "/images/portfolio/portfolio-minimal-dining-view-13.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 14",
    categoryLabel: "Residential / Classic Luxury",
    categories: ["Residential", "Styling", "Classic Luxury"],
    location: "Nigeria",
    description:
      "A cozy media lounge with warm finishes, soft seating, and elegant restraint.",
    image: "/images/portfolio/portfolio-cozy-media-lounge-14.jpg",
    span: "tall"
  },
  {
    title: "Portfolio Project 15",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Space Planning", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A double-height feature-wall interior with visual drama and purposeful styling.",
    image: "/images/portfolio/portfolio-double-height-feature-wall-15.jpg",
    span: "large"
  },
  {
    title: "Portfolio Project 16",
    categoryLabel: "Residential / Modern Luxury",
    categories: ["Residential", "Space Planning", "Modern Luxury"],
    location: "Nigeria",
    description:
      "A staircase lounge environment with integrated storage, proportion, and flow.",
    image: "/images/portfolio/portfolio-staircase-lounge-16.jpg",
    span: "wide"
  },
  {
    title: "Portfolio Project 17",
    categoryLabel: "Residential / Classic Luxury",
    categories: ["Residential", "Styling", "Classic Luxury"],
    location: "Nigeria",
    description:
      "A cream living room with soft lighting, comfortable seating, and quiet elegance.",
    image: "/images/portfolio/portfolio-cream-living-room-17.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 18",
    categoryLabel: "Commercial / Classic Luxury",
    categories: ["Commercial", "Styling", "Classic Luxury"],
    location: "Nigeria",
    description:
      "A formal dining room arranged with detail, symmetry, and refined finishing.",
    image: "/images/portfolio/portfolio-formal-dining-room-18.jpg",
    span: "medium"
  },
  {
    title: "Portfolio Project 19",
    categoryLabel: "Offices / Classic Luxury",
    categories: ["Commercial", "Space Planning", "Classic Luxury"],
    location: "Nigeria",
    description:
      "A neutral family lounge with practical comfort, calm styling, and polished detail.",
    image: "/images/portfolio/portfolio-neutral-family-lounge-19.jpg",
    span: "tall"
  }
];

export const featuredProject = portfolioItems[0];

export const transformation = {
  title: "Refined Living Room Transformation",
  location: "Nigeria",
  beforeImage: "/images/process/process-curtain-and-table-detail.jpg",
  afterImage: "/images/process/process-final-styling-detail.jpg",
  description:
    "A design journey that moves from concept planning to a refined completed space with furniture, light, texture, and finishing details."
};
