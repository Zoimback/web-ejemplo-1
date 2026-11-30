"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const links = [
  { href: "/trayectoria/", label: "Trayectoria" },
  { href: "/#capacidades", label: "Capacidades" },
  { href: "/trabaja-con-nosotros/", label: "Trabaja con nosotros" },
  { href: "/contacto/", label: "Contacto" },
];

type MainNavProps = {
  overlay?: boolean;
};

export function MainNav({ overlay = false }: MainNavProps) {
  const pathname = usePathname();
  const normalizedPathname = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const menuRef = useRef<HTMLDetailsElement>(null);
  const desktopClass = overlay ? "hero-navigation__desktop" : "site-navigation__desktop";
  const mobileClass = overlay ? "hero-navigation__mobile" : "site-navigation__mobile";

  function closeOnEscape(event: React.KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape") return;
    menuRef.current?.removeAttribute("open");
    menuRef.current?.querySelector("summary")?.focus();
  }

  function closeOnNavigate() {
    menuRef.current?.removeAttribute("open");
  }

  return (
    <nav className={overlay ? "hero-navigation" : "site-navigation"} aria-label="Principal">
      <div className={desktopClass}>
        {links.map(({ href, label }) => {
          const route = href === "/#capacidades" ? "/" : href;
          const normalizedRoute = route === "/" || route.endsWith("/") ? route : `${route}/`;
          const current = normalizedPathname === normalizedRoute ||
            (normalizedRoute === "/trabaja-con-nosotros/" && normalizedPathname.startsWith(normalizedRoute));
          return (
            <Link
              key={href}
              className={overlay ? `r-nav-${label === "Trabaja con nosotros" ? "careers" : label === "Capacidades" ? "capacidades" : label === "Contacto" ? "contact" : "trayectoria"}` : undefined}
              href={href}
              aria-current={current ? "page" : undefined}
            >
              {label}
            </Link>
          );
        })}
      </div>
      <details ref={menuRef} className={mobileClass} onKeyDown={closeOnEscape}>
        <summary aria-label="Menú">Menú</summary>
        <div>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={closeOnNavigate}>{label}</Link>
          ))}
        </div>
      </details>
    </nav>
  );
}