import type { NavItem } from "@/types/navigation";

export const brand = {
  name: "Ice Interior",
  service: "Luxury Interior Decoration",
  phone: "+234 704 764 3172",
  whatsapp: "2347047643172",
  email: "iceinteriorz@gmail.com",
  facebook: "https://www.facebook.com/iceinteriorr/"
} as const;

export const navigation: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" }
];
