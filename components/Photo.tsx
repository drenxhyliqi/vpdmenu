"use client";

import Image from "next/image";
import { useState } from "react";

interface PhotoProps {
  src?: string;
  alt: string;
  sizes: string;
  preload?: boolean;
}

/** Fills its parent. Falls back to the VPD mark if the photo is missing. */
export function Photo({ src, alt, sizes, preload = false }: PhotoProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || failedSrc === src) {
    return (
      <span className="photo-missing">
        <Image src="/images/logo.webp" alt="" width={65} height={96} />
      </span>
    );
  }

  return (
    <Image
      className="photo"
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      onError={() => setFailedSrc(src)}
    />
  );
}
