import type { Metadata } from "next";

export const SITE_URL = "https://buildnestnagpur.com";
export const DEFAULT_OG_IMAGE = {
  url: "/images/logo_transparent.png",
  width: 1338,
  height: 1176,
  alt: "Buildnest Logo",
};

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  robots?: Metadata["robots"];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  robots,
}: BuildPageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Buildnest",
      images: [DEFAULT_OG_IMAGE],
      locale: "en_IN",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
    ...(robots ? { robots } : {}),
  };
}
