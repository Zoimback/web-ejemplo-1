import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web project",
  description: "A full-stack web project template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}