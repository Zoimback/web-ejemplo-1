import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { DepartmentList } from "@/components/contact/department-list";
import { PageBanner } from "@/components/layout/page-banner";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta con las áreas de Meridian Orbital, una empresa ficticia creada como demostración.",
};

export default function ContactPage() {
  return (
    <main id="contenido">
      <SiteHeader />
      <PageBanner
        image="banner-contacto"
        eyebrow="Contacto · Empresa ficticia"
        title="Conversemos."
        description="Escríbenos sobre colaboraciones, prensa, consultas comerciales o talento."
      />
      <section className="contact-main content-width">
        <div>
          <h2>Envíanos un mensaje</h2>
          <ContactForm />
        </div>
        <DepartmentList />
      </section>
    </main>
  );
}