import Link from "next/link";
import { company, departmentContacts, sites } from "@/content/company";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__identity">
          <Link href="/" className="site-footer__brand">MERIDIAN ORBITAL</Link>
          <p>{company.mission}</p>
          <p className="site-fiction-notice">{company.fictionalNotice}</p>
        </div>
        <nav className="site-footer__links" aria-label="Enlaces del pie">
          <Link href="/trayectoria/">Trayectoria</Link>
          <Link href="/trabaja-con-nosotros/">Trabaja con nosotros</Link>
          <Link href="/contacto/">Contacto</Link>
        </nav>
        <div className="site-footer__contact">
          <h2>Contacto</h2>
          {departmentContacts.map((contact) => (
            <a key={contact.reason} href={`mailto:${contact.email}`}>{contact.email}</a>
          ))}
        </div>
        <div className="site-footer__sites">
          <h2>Sedes</h2>
          {sites.map((site) => <p key={site.name}>{site.city} · {site.role}</p>)}
        </div>
      </div>
      <div className="site-footer__legal">
        <span>© 2026 Meridian Orbital S.L. — Empresa ficticia con fines demostrativos</span>
        <span>Madrid · Toulouse</span>
      </div>
    </footer>
  );
}