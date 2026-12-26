"use client";

import { useState } from "react";
import type { PhoneFinishVariant } from "../models";
import PhoneModelPlaceholder from "./PhoneModelPlaceholder";

interface PhoneModelVisualProps {
  imageUrl?: string | null;
  name: string;
  finish: PhoneFinishVariant;
  brandId: string;
  className?: string;
}

/**
 * Renders the real model photo (`imageUrl`) when available, and gracefully falls back
 * to the color-matched SVG `<PhoneModelPlaceholder />` if `imageUrl` is missing or errors.
 */
export default function PhoneModelVisual({
  imageUrl,
  name,
  finish,
  brandId,
  className = "h-28 w-36",
}: PhoneModelVisualProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const hasError = Boolean(imageUrl && failedUrl === imageUrl);

  if (!imageUrl || hasError) {
    return (
      <PhoneModelPlaceholder
        variant={finish}
        brandId={brandId}
        className={className}
      />
    );
  }

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={name}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailedUrl(imageUrl)}
        className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_10px_18px_rgba(16,40,32,0.12)] transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}
