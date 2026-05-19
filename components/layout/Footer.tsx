import Link from "next/link";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { brand, navigation } from "@/data/brand";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-charcoal py-12 text-surface md:py-14">
      <div className="luxury-container grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-4">
            <BrandLogo />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-surface/70">
            Designing spaces with elegance, purpose, and precision for
            residential and commercial clients.
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.1em] text-bronze">
            Explore
          </p>
          <nav
            aria-label="Footer navigation"
            className="grid gap-3 text-sm text-surface/75"
          >
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-surface">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.1em] text-bronze">
            Contact
          </p>
          <div className="grid gap-3 text-sm text-surface/75">
            <a className="flex items-center gap-3 transition hover:text-surface" href={`tel:${brand.phone.replace(/\s/g, "")}`}>
              <PhoneCall size={16} />
              {brand.phone}
            </a>
            <a className="flex min-w-0 items-center gap-3 transition hover:text-surface" href={`mailto:${brand.email}`}>
              <Mail size={16} />
              <span className="break-all">{brand.email}</span>
            </a>
            <p className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 shrink-0" />
              <span>{brand.location}</span>
            </p>
            <a className="flex items-center gap-3 transition hover:text-surface" href={brand.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon size={16} />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
