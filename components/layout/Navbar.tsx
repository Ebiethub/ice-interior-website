"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { brand, navigation } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-surface/94 backdrop-blur-md">
      <div className="luxury-container relative flex min-h-16 items-center justify-between py-2 md:min-h-[4.5rem] md:py-2.5 lg:min-h-20">
        <Link
          href="/"
          className="flex min-w-0 items-center"
          aria-label="Ice Interiorr home"
          onClick={() => setIsOpen(false)}
        >
          <BrandLogo priority />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 text-sm font-medium text-taupe md:flex lg:gap-5 xl:gap-6"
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
            className="min-h-10 px-4 text-sm"
            icon={<WhatsAppIcon size={15} />}
          >
            Consult
          </Button>
        </div>

        <button
          type="button"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-charcoal md:hidden"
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
            className="absolute left-0 right-0 top-full z-50 border-b border-[var(--line)] bg-surface/98 px-4 py-4 shadow-[0_16px_42px_rgba(34,31,27,0.1)] backdrop-blur-md md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="grid gap-1 text-sm font-medium text-charcoal"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-[var(--line)] px-1 py-2.5 transition last:border-b-0 hover:text-bronze-dark"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Button
              href={`https://wa.me/${brand.whatsapp}`}
              className="mt-4 min-h-10 w-full px-4 text-sm"
              icon={<WhatsAppIcon size={15} />}
            >
              Consult
            </Button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
