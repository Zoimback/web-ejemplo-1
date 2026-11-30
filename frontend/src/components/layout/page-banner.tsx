import { ResponsiveImage } from "@/components/responsive-image";
import type { ImageName } from "@/content/images";

type PageBannerProps = {
  image: ImageName;
  eyebrow: string;
  title: string;
  description: string;
};

export function PageBanner({ image, eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="page-banner">
      <ResponsiveImage className="page-banner__image" name={image} priority sizes="100vw" />
      <div className="page-banner__content">
        <p className="page-banner__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-banner__description">{description}</p>
      </div>
    </section>
  );
}