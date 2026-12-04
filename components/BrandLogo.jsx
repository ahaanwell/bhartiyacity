import Image from "next/image";
import Link from "next/link";

export default function BrandLogo({
  href = "/",
  ariaLabel = "Bhartiya City home",
  className = "inline-flex shrink-0 items-center",
  imageClassName = "h-11 w-auto object-contain",
  preload = false,
  children,
}) {
  return (
    <Link href={href} aria-label={ariaLabel} className={className}>
      <Image
        alt="Bhartiya City"
        className={imageClassName}
        height={52}
        preload={preload}
        src="/logo.webp"
        width={146}
      />
      {children}
    </Link>
  );
}
