import Image from "next/image";
import type { ReactNode } from "react";
import rawDimensions from "@/data/imageDimensions.json";

export interface ImageDimension {
  width: number;
  height: number;
}

const IMAGE_DIMENSIONS: Record<string, ImageDimension> = rawDimensions;

const DEFAULT_DIMENSION: ImageDimension = { width: 1200, height: 900 };

/**
 * Returns the intrinsic pixel dimensions for a local image path,
 * falling back to 4:3 when metadata is unavailable.
 */
export function getImageDimensions(src: string): ImageDimension {
  return IMAGE_DIMENSIONS[src] ?? DEFAULT_DIMENSION;
}

/**
 * Returns true if the image's natural height exceeds its natural width.
 */
export function isPortraitDimensions(src: string): boolean {
  const { width, height } = getImageDimensions(src);
  return height > width;
}

interface AdaptiveImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  /** Classes applied to the outer relative frame container. */
  className?: string;
  /** Classes applied directly to the Next.js Image element. */
  imgClassName?: string;
  /**
   * "intrinsic": image fills container width and sizes height naturally (w-full h-auto).
   * "contain-bounded": image fits completely inside a bounded container (e.g. max-h-[75vh]) using object-contain.
   */
  mode?: "intrinsic" | "contain-bounded";
  /** Optional inline style on the outer frame container. */
  style?: React.CSSProperties;
  /** Optional overlays (gradients, badges, captions) rendered inside the image frame. */
  children?: ReactNode;
}

/**
 * Renders a Next.js Image whose frame adapts to the source image's intrinsic
 * aspect ratio, preventing unwanted cropping, distortion, and layout shifts.
 */
export default function AdaptiveImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  quality,
  className = "",
  imgClassName = "",
  mode = "intrinsic",
  style,
  children,
}: AdaptiveImageProps) {
  const { width, height } = getImageDimensions(src);

  if (mode === "contain-bounded") {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${className}`}
        style={style}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          quality={quality}
          className={`max-w-full max-h-full w-auto h-auto object-contain block ${imgClassName}`}
        />
        {children}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, ...style }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={`w-full h-full object-contain block ${imgClassName}`}
      />
      {children}
    </div>
  );
}
