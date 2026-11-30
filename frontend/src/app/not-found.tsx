import Link from "next/link";

export default function NotFound() {
  return (
    <main id="contenido" className="not-found-page">
      <p>MERIDIAN ORBITAL · 404</p>
      <h1>Esta órbita no existe</h1>
      <p>La dirección que buscas no aparece en nuestro mapa de misión.</p>
      <Link href="/">Volver al inicio</Link>
    </main>
  );
}