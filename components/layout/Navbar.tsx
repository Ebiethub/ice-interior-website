"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { useState } from "react";
import { brand, navigation } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-surface/92 backdrop-blur-xl">
      <div className="luxury-container relative flex min-h-[4.5rem] items-center justify-between py-3 md:min-h-20">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="Ice Interior home"
          onClick={() => setIsOpen(false)}
        >
          <span className="relative size-10 shrink-0 overflow-hidden rounded-full border border-cyan-soft bg-charcoal sm:size-11">
            <Image
              src="/branding/Logo.jpg"
              alt="Ice Interior logo"
              fill
              sizes="44px"
              className="object-cover"
            />
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-xl leading-none text-charcoal sm:text-2xl">
              {brand.name}
            </span>
            <span className="hidden text-[0.62rem] font-bold uppercase tracking-[0.24em] text-turquoise sm:block">
              Luxury Decoration
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-taupe md:flex xl:gap-8"
        >
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-charcoal">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            href={`https://wa.me/${brand.whatsapp}`}
            className="min-h-11 px-5"
            icon={<WhatsAppIcon size={16} />}
          >
            Consult
          </Button>
        </div>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--line)] text-charcoal md:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <Menu size={20} />
        </button>

        {isOpen ? (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full z-50 border-b border-[var(--line)] bg-surface/98 px-4 py-5 shadow-[0_24px_70px_rgba(34,31,27,0.12)] backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="grid gap-1 text-sm font-medium text-charcoal"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-[var(--line)] px-1 py-3 transition last:border-b-0 hover:text-bronze-dark"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Button
              href={`https://wa.me/${brand.whatsapp}`}
              className="mt-5 w-full"
              icon={<WhatsAppIcon size={16} />}
            >
              Consult
            </Button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
