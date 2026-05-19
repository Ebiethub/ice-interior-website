import { CalendarDays, Mail, MapPin, PhoneCall, Sparkles } from "lucide-react";
import { brand } from "@/data/brand";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

export const contactCards = [
  {
    title: "Phone",
    detail: brand.phone,
    href: `tel:${brand.phone.replace(/\s/g, "")}`,
    note: "Call to begin your transformation journey",
    icon: PhoneCall
  },
  {
    title: "WhatsApp",
    detail: brand.phone,
    href: `https://wa.me/${brand.whatsapp}`,
    note: "Start a consultation chat",
    icon: WhatsAppIcon
  },
  {
    title: "Email",
    detail: brand.email,
    href: `mailto:${brand.email}`,
    note: "Send project briefs, photos, and goals",
    icon: Mail
  },
  {
    title: "Instagram",
    detail: "@iceinteriorr",
    href: brand.instagram,
    note: "View social updates and portfolio moments",
    icon: InstagramIcon
  }
];

export const availability = {
  title: "Office Hours",
  detail: brand.hours,
  note: "Consultations are scheduled by appointment for residential and commercial projects.",
  icon: CalendarDays
};

export const locationCard = {
  title: "Location",
  detail: brand.location,
  note: "Serving Abuja, Lagos, Akwa Ibom State, and selected projects by appointment.",
  icon: MapPin
};

export const contactFaqs = [
  {
    question: "How long do projects take?",
    answer:
      "Timelines depend on the scope, sourcing needs, approvals, and installation requirements. Each project begins with a clear schedule."
  },
  {
    question: "Do you work with commercial spaces?",
    answer:
      "Yes. Ice Interiorr designs commercial spaces, offices, and business environments that elevate brand identity and productivity."
  },
  {
    question: "Can consultations be virtual?",
    answer:
      "Yes. Virtual consultations are available, especially for early project discovery, mood direction, and furniture or decor guidance."
  }
];

export const projectTypes = [
  "Residential Interior Design",
  "Commercial Space Design",
  "Space Planning & Layout Optimization",
  "Interior Decoration & Styling",
  "3D Visualization & Concept Development",
  "Project Supervision",
  "Furniture & Material Sourcing",
  "Renovation Supervision"
];

export const consultationHighlights = [
  "Style preferences, space goals, and budget",
  "Mood boards, layout plans, and curated proposals",
  "Clear next steps for execution and supervision"
];

export const mapPlaceholder = {
  title: brand.location,
  description:
    "Begin your transformation journey with Ice Interiorr. Consultations are arranged privately by appointment.",
  icon: Sparkles
};
