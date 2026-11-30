import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/layout/page-banner";
import { SiteHeader } from "@/components/layout/site-header";
import { Timeline } from "@/components/timeline/timeline";

export const metadata: Metadata = {
  title: "Trayectoria",
  description: "Recorre los hitos de Meridian Orbital, una empresa espacial ficticia creada como demostración.",
};

export default function TrajectoryPage() {
  return (
    <main id="contenido">
      <SiteHeader />
      <PageBanner
        image="banner-trayectoria"
        eyebrow="2011 — 2026 · Empresa ficticia"
        title="Nuestra trayectoria"
        description="Un recorrido demostrativo por los hitos de ingeniería, lanzamientos y operaciones de Meridian Orbital."
      />
      <Timeline />
      <section className="closing-band">
        <p>¿Te gustaría contar la trayectoria de tu empresa?</p>
        <Link href="/contacto/">Hablemos de tu proyecto</Link>
      </section>
    </main>
  );
}