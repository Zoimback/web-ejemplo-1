import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "assets", "images");
const outputDir = path.join(root, "public", "images");
const platesDir = path.join(root, "public", "plates");
const manifestPath = path.join(root, "src", "content", "image-manifest.json");

const catalog = {
  "logo-mark": { width: 1024, height: 1024, anchor: "centre", widths: [64, 128], logo: true, plate: true },
  "og-image": { width: 1200, height: 630, anchor: "centre", widths: [1200], social: true },
  "hero-earth": { width: 3840, height: 1400, anchor: "south", widths: [960, 1600, 2560, 3840], plate: true },
  "hero-earth-mobile": { width: 1200, height: 1800, anchor: "south", widths: [600, 900, 1200] },
  "cap-launchers": { width: 1600, height: 1200, anchor: "centre", widths: [480, 800, 1200, 1600], plate: true },
  "cap-satellites": { width: 1600, height: 1200, anchor: "centre", widths: [480, 800, 1200, 1600], plate: true },
  "cap-orbital-services": { width: 1600, height: 1200, anchor: "centre", widths: [480, 800, 1200, 1600], plate: true },
  "banner-trayectoria": { width: 2400, height: 900, anchor: "centre", widths: [800, 1600, 2400] },
  "banner-trabaja": { width: 2400, height: 900, anchor: "centre", widths: [800, 1600, 2400] },
  "banner-contacto": { width: 2400, height: 900, anchor: "centre", widths: [800, 1600, 2400] },
  "hito-2011-fundacion": { width: 1200, height: 800, anchor: "centre", widths: [480, 800, 1200] },
  "hito-2014-motor": { width: 1200, height: 800, anchor: "centre", widths: [480, 800, 1200] },
  "hito-2017-primer-satelite": { width: 1200, height: 800, anchor: "centre", widths: [480, 800, 1200] },
  "hito-2019-primer-lanzamiento": { width: 1200, height: 800, anchor: "centre", widths: [480, 800, 1200] },
  "hito-2022-reutilizacion": { width: 1200, height: 800, anchor: "centre", widths: [480, 800, 1200] },
  "hito-2025-constelacion": { width: 1200, height: 800, anchor: "centre", widths: [480, 800, 1200] },
};

await mkdir(outputDir, { recursive: true });
await mkdir(platesDir, { recursive: true });
const manifest = [];
const missing = [];

for (const [name, definition] of Object.entries(catalog)) {
  const source = path.join(sourceDir, `${name}.png`);
  let sourceStats;

  try {
    sourceStats = await stat(source);
  } catch {
    missing.push(name);
    continue;
  }

  const metadata = await sharp(source).metadata();
  const dominant = await sharp(source).stats();
  const color = `#${[dominant.dominant.r, dominant.dominant.g, dominant.dominant.b]
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")}`;
  let normalizedSource = source;

  if (definition.logo && !metadata.hasAlpha) {
    const { data, info } = await sharp(source).removeAlpha().greyscale().raw().toBuffer({
      resolveWithObject: true,
    });
    const rgba = Buffer.alloc(info.width * info.height * 4);
    for (let index = 0; index < data.length; index += 1) {
      const target = index * 4;
      rgba[target] = 255;
      rgba[target + 1] = 255;
      rgba[target + 2] = 255;
      rgba[target + 3] = data[index];
    }
    normalizedSource = await sharp(rgba, {
      raw: { width: info.width, height: info.height, channels: 4 },
    }).png().toBuffer();
  }

  const widths = definition.widths.filter((width) => width <= (metadata.width ?? width));
  const outputWidths = widths.length > 0 ? widths : [Math.min(metadata.width ?? 480, definition.widths[0])];

  for (const width of outputWidths) {
    const height = Math.round((width * definition.height) / definition.width);
    const outputBase = path.join(outputDir, `${name}-${width}`);
    const outputs = definition.social
      ? [`${outputBase}.avif`, `${outputBase}.webp`, path.join(outputDir, "og-image.jpg")]
      : definition.logo
        ? [`${outputBase}.webp`]
        : [`${outputBase}.avif`, `${outputBase}.webp`];
    const fresh = await Promise.all(outputs.map(async (output) => {
      try {
        return (await stat(output)).mtimeMs >= sourceStats.mtimeMs;
      } catch {
        return false;
      }
    }));

    if (fresh.every(Boolean)) continue;

    const image = sharp(normalizedSource).resize(width, height, {
      fit: "cover",
      position: definition.anchor,
    });

    if (!definition.logo) {
      await image.clone().avif({ quality: 50 }).toFile(`${outputBase}.avif`);
      await image.clone().webp({ quality: 72 }).toFile(`${outputBase}.webp`);
    } else {
      await image.clone().webp({ quality: 82 }).toFile(`${outputBase}.webp`);
    }

    if (definition.social) {
      await image.clone().jpeg({ quality: 82 }).toFile(path.join(outputDir, "og-image.jpg"));
    }
  }

  if (definition.logo) {
    const logoInput = sharp(normalizedSource);
    await logoInput.clone().resize(32, 32, { fit: "contain" }).png().toFile(path.join(root, "public", "favicon-32.png"));
    await logoInput.clone().resize(180, 180, { fit: "contain" }).png().toFile(path.join(root, "public", "apple-touch-icon.png"));
    await logoInput.clone().resize(512, 512, { fit: "contain" }).png().toFile(path.join(root, "public", "icon-512.png"));
  }

  if (definition.plate) {
    await sharp(definition.logo ? normalizedSource : source)
      .png()
      .toFile(path.join(platesDir, `${name}.png`));
  }

  manifest.push({
    name,
    width: definition.width,
    height: definition.height,
    widths: outputWidths,
    formats: definition.logo ? ["webp"] : ["avif", "webp"],
    color,
  });
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.info(`Image pipeline: ${manifest.length} available, ${missing.length} missing.`);
if (missing.length) console.info(`Missing assets: ${missing.join(", ")}`);