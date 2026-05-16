import Link from "next/link";
import Image from "next/image";
import { Mail, PhoneCall } from "lucide-react";
import { brand, navigation } from "@/data/brand";
import { FacebookIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  return (
    <footer className="bg-charcoal py-12 text-surface md:py-14">
      <div className="luxury-container grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full border border-surface/10 bg-black sm:size-14">
              <Image
                src="/branding/Logo.jpg"
                alt="Ice Interior logo"
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>
            <p className="font-heading text-2xl sm:text-3xl">{brand.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-surface/70">
            Bright luxury interior decoration with warm neutrals, turquoise
            brand accents, soft gold highlights, and a refined client
            experience.
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-bronze">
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
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-bronze">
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
            <a className="flex items-center gap-3 transition hover:text-surface" href={brand.facebook} target="_blank" rel="noreferrer">
              <FacebookIcon size={16} />
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
