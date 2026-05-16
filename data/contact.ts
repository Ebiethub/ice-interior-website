import { CalendarDays, Mail, PhoneCall, Sparkles } from "lucide-react";
import { brand } from "@/data/brand";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

export const contactCards = [
  {
    title: "Phone",
    detail: brand.phone,
    href: `tel:${brand.phone.replace(/\s/g, "")}`,
    note: "Direct calls for project inquiries",
    icon: PhoneCall
  },
  {
    title: "WhatsApp",
    detail: "Start a consultation chat",
    href: `https://wa.me/${brand.whatsapp}`,
    note: "Fastest way to discuss your space",
    icon: WhatsAppIcon
  },
  {
    title: "Email",
    detail: brand.email,
    href: `mailto:${brand.email}`,
    note: "Send project briefs and photos",
    icon: Mail
  },
  {
    title: "Facebook",
    detail: "Ice Interior portfolio",
    href: brand.facebook,
    note: "View social updates and recent work",
    icon: FacebookIcon
  }
];

export const availability = {
  title: "Business Availability",
  detail: "Monday - Saturday",
  note: "Consultations are scheduled by appointment for residential, hospitality, office, and commercial projects.",
  icon: CalendarDays
};

export const contactFaqs = [
  {
    question: "How long do projects take?",
    answer:
      "Timelines depend on the scope, sourcing needs, and installation requirements. A styling consultation may move quickly, while full decoration projects need a more detailed schedule."
  },
  {
    question: "Do you work with commercial spaces?",
    answer:
      "Yes. Ice Interior supports offices, hotels, hospitality spaces, and premium commercial environments."
  },
  {
    question: "Can consultations be virtual?",
    answer:
      "Yes. Virtual consultations are available, especially for early project discovery, mood direction, and furniture or decor guidance."
  }
];

export const projectTypes = [
  "Residential Interior",
  "Luxury Home Styling",
  "Hotel Interior Decoration",
  "Office Interior Decoration",
  "Commercial Space",
  "Furniture & Decor Consultation",
  "Renovation Styling",
  "Custom Interior Concept"
];

export const consultationHighlights = [
  "Private project discovery",
  "Mood and style direction",
  "Next-step decoration guidance"
];

export const mapPlaceholder = {
  title: "Location by Appointment",
  description:
    "Ice Interior consultations are arranged privately. Share your project location and we will coordinate the best consultation format.",
  icon: Sparkles
};
