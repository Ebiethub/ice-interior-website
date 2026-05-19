import Image from "next/image";

type BrandLogoProps = {
  priority?: boolean;
};

export function BrandLogo({ priority = false }: BrandLogoProps) {
  return (
    <span className="relative block h-12 w-[118px] shrink-0 overflow-hidden md:h-[52px] md:w-[156px] lg:h-[60px] lg:w-[190px]">
      <Image
        src="/branding/logo-navbar.png"
        alt="Ice Interiorr logo"
        fill
        priority={priority}
        sizes="(min-width: 1024px) 190px, (min-width: 768px) 156px, 118px"
        quality={100}
        className="object-contain object-left"
      />
    </span>
  );
}
