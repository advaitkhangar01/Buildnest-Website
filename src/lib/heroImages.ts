import fs from "node:fs";
import path from "node:path";

export interface HeroImageItem {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const HERO_IMAGE_DIR = path.join(process.cwd(), "public", "images", "hero section");

const APPROVED_HERO_FILES = [
  {
    fileName: "img1.png",
    alt: "Modern Cream & Champagne-Bronze Residential Architecture by Buildnest in Nagpur",
    width: 1408,
    height: 1117,
  },
  {
    fileName: "img2.png",
    alt: "Contemporary Charcoal Stone & Timber Residence by Buildnest in Nagpur",
    width: 1408,
    height: 1117,
  },
  {
    fileName: "img3.png",
    alt: "Sculptural White Curved Modern Villa Elevation by Buildnest in Nagpur",
    width: 1408,
    height: 1117,
  },
  {
    fileName: "img4.png",
    alt: "Travertine & Warm Wood Contemporary Home Elevation by Buildnest in Nagpur",
    width: 1408,
    height: 1117,
  },
] as const;

/**
 * Returns the four approved architectural hero images from `public/images/hero section`.
 */
export function getHeroImages(): HeroImageItem[] {
  return APPROVED_HERO_FILES.filter(({ fileName }) =>
    fs.existsSync(path.join(HERO_IMAGE_DIR, fileName))
  ).map(({ fileName, alt, width, height }) => ({
    src: `/images/hero section/${fileName}`,
    alt,
    width,
    height,
  }));
}
