import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { MainNav } from "@/components/layout/main-nav";

type SiteHeaderProps = {
  overlay?: boolean;
};

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  return (
    <header className={overlay ? "hero-header" : "site-header"}>
      <Link
        className={overlay ? "hero-brand" : "site-brand"}
        href="/"
        aria-label="Meridian Orbital, inicio"
      >
        <ResponsiveImage
          className={overlay ? "hero-brand__mark" : "site-brand__mark"}
          name="logo-mark"
          plateSrc="/plates/logo-mark.png"
          priority
        />
        <span className={overlay ? "hero-wordmark r-brand-wordmark" : "site-brand__wordmark"}>
          MERIDIAN ORBITAL
        </span>
      </Link>
      <MainNav overlay={overlay} />
    </header>
  );
}