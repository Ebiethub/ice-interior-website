import {
  Armchair,
  BedDouble,
  Building2,
  DraftingCompass,
  Gem,
  Hotel,
  LampDesk,
  Paintbrush,
  RefreshCw,
  Sparkles
} from "lucide-react";

export const services = [
  {
    number: "01",
    title: "Interior Decoration",
    summary:
      "A complete decorative composition for rooms that need beauty, warmth, and a precise luxury atmosphere.",
    description:
      "We orchestrate furniture, lighting, textiles, decor, art, scent, and finishing details so every space carries a refined story. The result is elegant, personal, and quietly memorable.",
    image: "/images/services/interior-decoration.jpg",
    alt: "Luxury living room with sculptural decor and warm neutral tones.",
    icon: Sparkles
  },
  {
    number: "02",
    title: "Luxury Home Styling",
    summary:
      "Elevated styling for private homes, apartments, bedrooms, lounges, dining rooms, and feature spaces.",
    description:
      "We curate objects, fabrics, greenery, artwork, and accessories with intentional restraint, creating homes that feel polished without losing comfort or personality.",
    image: "/images/services/luxury-home-styling.jpg",
    alt: "Sophisticated bedroom corner styled with premium linens.",
    icon: BedDouble
  },
  {
    number: "03",
    title: "Hotel Interior Decoration",
    summary:
      "Atmospheric decoration for boutique hotels, lounges, suites, lobbies, and hospitality touchpoints.",
    description:
      "We shape guest environments with memorable visual cues, soft lighting, tactile materials, and photogenic details that make a stay feel considered and exclusive.",
    image: "/images/services/hotel-interior-decoration.jpg",
    alt: "Boutique hotel interior with elegant architectural lighting.",
    icon: Hotel
  },
  {
    number: "04",
    title: "Office Interior Decoration",
    summary:
      "Premium office styling for executive rooms, reception areas, meeting spaces, and client-facing workrooms.",
    description:
      "We create polished business interiors with calm authority, balancing ergonomic needs with decorative impact, brand tone, and a quietly impressive client experience.",
    image: "/images/services/office-interior-decoration.jpg",
    alt: "Premium executive office with refined desk and wall details.",
    icon: Building2
  },
  {
    number: "05",
    title: "Space Planning",
    summary:
      "Clear spatial direction for better circulation, furniture placement, zoning, openness, and visual balance.",
    description:
      "We study how movement, light, proportions, and room function interact, then map layouts that make the space feel more generous, intuitive, and beautiful.",
    image: "/images/services/space-planning.jpg",
    alt: "Minimal architectural stair with soft light and open spatial flow.",
    icon: DraftingCompass
  },
  {
    number: "06",
    title: "Furniture & Decor Consultation",
    summary:
      "Expert selection guidance for statement furniture, decor, finishes, lighting, and accessories.",
    description:
      "We help you source or commission pieces that suit your budget, architecture, and desired mood, preventing costly mismatches and giving the room a cohesive finish.",
    image: "/images/services/furniture-decor-consultation.jpg",
    alt: "Close-up of luxury material and bespoke furniture details.",
    icon: Armchair
  },
  {
    number: "07",
    title: "Renovation Styling",
    summary:
      "Decorative direction for refreshed spaces, post-renovation finishing, and room transformations.",
    description:
      "When the construction work is done or nearly complete, we bring the final layer: color balance, furnishing, accents, accessories, and visual softness.",
    image: "/images/home/heritage-villa.jpg",
    alt: "Renovated luxury living room with fireplace and layered styling.",
    icon: RefreshCw
  },
  {
    number: "08",
    title: "Custom Interior Concepts",
    summary:
      "Bespoke mood, palette, material, and decoration concepts for unique homes and commercial spaces.",
    description:
      "We translate your taste, lifestyle, and space requirements into a clear visual concept that can guide furnishing, procurement, renovation, and future styling decisions.",
    image: "/images/home/skyline-penthouse.jpg",
    alt: "Minimal dining area with sculptural lighting and premium furniture.",
    icon: Paintbrush
  }
];

export const serviceReasons = [
  {
    title: "Bright Luxury Identity",
    description:
      "Warm white, beige, charcoal, soft gold, and turquoise accents keep the brand feeling premium, airy, and distinctive.",
    icon: Gem
  },
  {
    title: "Detail-Led Styling",
    description:
      "We focus on the final layers that make a room feel finished: texture, proportion, lighting, art, and decor placement.",
    icon: LampDesk
  },
  {
    title: "Clear Visual Direction",
    description:
      "Every recommendation supports a coherent mood, making decisions easier and reducing visual noise.",
    icon: DraftingCompass
  }
];

export const serviceProcess = [
  {
    step: "Consultation",
    text: "We discuss your space, lifestyle, timeline, budget, preferred mood, and the level of support required."
  },
  {
    step: "Concept",
    text: "We define the decorative direction with palettes, materials, furniture references, and styling priorities."
  },
  {
    step: "Styling",
    text: "Furniture, accessories, lighting, artwork, and accents are sourced, arranged, and refined."
  },
  {
    step: "Final Reveal",
    text: "The finished space is reviewed for balance, comfort, photography readiness, and everyday usability."
  }
];
