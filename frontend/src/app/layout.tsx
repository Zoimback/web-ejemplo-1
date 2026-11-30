import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";

const hubotSans = localFont({
  src: "../../public/fonts/hubot-sans-latin.woff2",
  weight: "200 700",
  display: "swap",
  variable: "--font-hubot-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Meridian Orbital — Acceso al espacio, desde Europa",
    template: "%s — Meridian Orbital",
  },
  description: "Una empresa ficticia de exploración espacial, creada como escaparate de diseño y desarrollo web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={hubotSans.variable}>
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}