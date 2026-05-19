import type { NavItem } from "@/types/navigation";

export const brand = {
  name: "Ice Interiorr",
  service: "Interior Decoration & Styling",
  phone: "+234 704 764 3172",
  whatsapp: "2347047643172",
  email: "iceinteriorz@gmail.com",
  facebook: "https://www.facebook.com/iceinteriorr/",
  instagram: "https://www.instagram.com/iceinteriorr/",
  location: "Abuja, Lagos & Akwa Ibom State, Nigeria",
  hours: "Monday - Friday: 9:00 AM - 5:00 PM | By Appointment"
} as const;

export const navigation: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" }
];
