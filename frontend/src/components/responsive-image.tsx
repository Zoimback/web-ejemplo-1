import manifest from "@/content/image-manifest.json";
import { images, type ImageName } from "@/content/images";
import { withBasePath } from "@/lib/base-path";

type ManifestEntry = {
  name: ImageName;
  width: number;
  height: number;
  widths: number[];
  formats: ("avif" | "webp")[];
  color: string;
};

type ArtDirection = {
  media: string;
  name: ImageName;
};

type ResponsiveImageProps = {
  name: ImageName;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  plateSrc?: string;
  artDirection?: ArtDirection;
};

const entries = manifest as ManifestEntry[];

function srcSet(name: ImageName, widths: number[], format: "avif" | "webp") {
  return widths
    .map((width) => `${withBasePath(`/images/${name}-${width}.${format}`)} ${width}w`)
    .join(", ");
}

export function ResponsiveImage({
  name,
  alt = images[name].alt,
  sizes = "100vw",
  priority = false,
  className,
  plateSrc,
  artDirection,
}: ResponsiveImageProps) {
  const entry = entries.find((image) => image.name === name);

  if (!entry) {
    const { width, height } = images[name];

    return (
      <div
        className={className}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        style={{
          aspectRatio: `${width} / ${height}`,
          background: "linear-gradient(145deg, #1b1f27, #090c13 72%)",
          width: "100%",
        }}
      />
    );
  }

  const desktopWebp = srcSet(name, entry.widths, "webp");
  const desktopAvif = srcSet(name, entry.widths, "avif");
  const alternate = artDirection
    ? entries.find((image) => image.name === artDirection.name)
    : undefined;

  return (
    <picture className={className}>
      {alternate && artDirection && alternate.formats.includes("avif") && (
        <source
          media={artDirection.media}
          type="image/avif"
          srcSet={srcSet(artDirection.name, alternate.widths, "avif")}
          sizes={sizes}
        />
      )}
      {alternate && artDirection && alternate.formats.includes("webp") && (
        <source
          media={artDirection.media}
          type="image/webp"
          srcSet={srcSet(artDirection.name, alternate.widths, "webp")}
          sizes={sizes}
        />
      )}
      {entry.formats.includes("avif") && (
        <source type="image/avif" srcSet={desktopAvif} sizes={sizes} />
      )}
      {entry.formats.includes("webp") && (
        <source type="image/webp" srcSet={desktopWebp} sizes={sizes} />
      )}
      {plateSrc && (
        <source type="image/png" srcSet={withBasePath(plateSrc)} sizes={sizes} />
      )}
      <img
        src={withBasePath(plateSrc ?? `/images/${name}-${entry.widths[0]}.webp`)}
        srcSet={plateSrc ? undefined : desktopWebp}
        sizes={sizes}
        width={entry.width}
        height={entry.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        style={{ backgroundColor: name === "logo-mark" ? "transparent" : entry.color, width: "100%" }}
      />
    </picture>
  );
}