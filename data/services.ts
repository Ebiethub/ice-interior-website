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
    title: "Residential Interior Design",
    summary:
      "Creating warm, refined homes that enhance everyday living.",
    description:
      "We shape residential interiors around lifestyle, comfort, movement, and personal identity, creating homes that feel elegant, practical, and deeply intentional.",
    image: "/images/services/service-luxury-lounge-design.jpg",
    alt: "Luxury residential lounge with refined furniture, warm lighting, and layered decor.",
    icon: Sparkles
  },
  {
    number: "02",
    title: "Commercial Space Design",
    summary:
      "Designing offices and business spaces that elevate identity and productivity.",
    description:
      "We create professional interiors that support brand presence, client confidence, productivity, and a refined business atmosphere.",
    image: "/images/services/service-open-living-dining-design.jpg",
    alt: "Elegant commercial-style open interior with refined furniture and lighting.",
    icon: Building2
  },
  {
    number: "03",
    title: "Space Planning & Layout Optimization",
    summary:
      "Maximizing functionality, movement, and flow within your environment.",
    description:
      "We study how people move through a room, then refine furniture placement, zones, circulation, and proportion so the space works beautifully.",
    image: "/images/services/service-modern-dining-design.jpg",
    alt: "Modern dining space with optimized layout, clear movement, and elegant styling.",
    icon: DraftingCompass
  },
  {
    number: "04",
    title: "Interior Decoration & Styling",
    summary:
      "Curating furniture, lighting, wall treatments, accessories, and finishes.",
    description:
      "We bring cohesion to every layer of the interior, selecting and arranging the pieces that make a space feel complete, balanced, and luxurious.",
    image: "/images/services/service-bespoke-lounge-styling.jpg",
    alt: "Bespoke lounge styling with curated furniture, lighting, and refined decor.",
    icon: BedDouble
  },
  {
    number: "05",
    title: "3D Visualization & Concept Development",
    summary:
      "Realistic design previews before project execution.",
    description:
      "We translate ideas into clear visual direction through mood, layout, materials, and concept development before execution begins.",
    image: "/images/services/service-staircase-dining-interior.jpg",
    alt: "Staircase and dining interior showing spatial flow and refined concept direction.",
    icon: Paintbrush
  },
  {
    number: "06",
    title: "Project Supervision",
    summary:
      "Professional oversight for quality, precision, and timely delivery.",
    description:
      "We provide structured monitoring across procurement, installation, coordination, finishing, and handover so the design intent is protected.",
    image: "/images/services/service-luxury-dining-living.jpg",
    alt: "Luxury dining and living interior with precise finishing and coordinated details.",
    icon: Armchair
  },
  {
    number: "07",
    title: "Furniture & Material Sourcing",
    summary:
      "Guidance for furniture, materials, lighting, and finish selections.",
    description:
      "We help source and coordinate pieces that suit your budget, architecture, lifestyle, and desired atmosphere.",
    image: "/images/services/service-marble-dining-design.jpg",
    alt: "Marble dining area with refined furniture and material coordination.",
    icon: RefreshCw
  },
  {
    number: "08",
    title: "Renovation Supervision",
    summary:
      "Professional guidance for refreshed spaces and finishing upgrades.",
    description:
      "We support renovation decisions, finishing details, and styling direction so transformed spaces feel polished and cohesive.",
    image: "/images/services/service-bathroom-laundry-design.jpg",
    alt: "Detailed interior finish area with thoughtful styling and material choices.",
    icon: Hotel
  }
];

export const serviceReasons = [
  {
    title: "Premium Finishing Standards",
    description:
      "High-quality workmanship and materials that elevate beauty, durability, and value.",
    icon: Gem
  },
  {
    title: "Reliable Delivery Timelines",
    description:
      "Efficient project completion without compromising quality or refined execution.",
    icon: LampDesk
  },
  {
    title: "Detail-Driven Execution",
    description:
      "Precision in every element, from layout planning to final finishing touches.",
    icon: DraftingCompass
  }
];

export const serviceProcess = [
  {
    step: "Consultation",
    text: "Understanding your needs, style preferences, space goals, and budget.",
    image: "/images/process/process-pendant-lighting-detail.jpg"
  },
  {
    step: "Concept Development",
    text: "Creating mood boards, layout plans, and curated design proposals.",
    image: "/images/process/process-stair-hallway-detail.jpg"
  },
  {
    step: "Approval & Planning",
    text: "Finalizing the design direction, materials, scope, and project timeline.",
    image: "/images/process/process-finished-dining-detail.jpg"
  },
  {
    step: "Execution & Supervision",
    text: "Managing procurement, installation, coordination, and professional monitoring.",
    image: "/images/process/process-double-height-lighting-study.jpg"
  },
  {
    step: "Final Styling & Handover",
    text: "Applying finishing touches and delivering a refined completed space.",
    image: "/images/process/process-wall-and-lighting-detail.jpg"
  }
];
