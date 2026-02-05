"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

export function ImageWithFallback(props: ImageProps) {
  const [error, setError] = useState(false);

  if (error) {
    const fillClass = props.fill ? "absolute inset-0 w-full h-full" : "min-h-[120px]";
    return (
      <div
        className={`${fillClass} bg-gradient-to-br from-blue-200/60 to-cyan-200/50 flex items-center justify-center text-blue-700/50 text-sm font-medium`}
        aria-hidden
      >
        Add image
      </div>
    );
  }

  return (
    <Image
      {...props}
      onError={() => setError(true)}
      alt={props.alt}
    />
  );
}
