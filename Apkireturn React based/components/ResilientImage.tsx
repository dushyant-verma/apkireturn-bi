'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps {
  src: StaticImageData;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fallbackLabel?: string;
}

export default function ResilientImage({
  src,
  alt,
  className = 'object-cover',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF3FC] via-[#DCEBF9] to-[#C6DCF4] p-6 text-center"
      >
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-deep-navy/20 bg-white/75">
          <ShieldCheck className="h-4 w-4 text-primary-blue" />
        </div>
        <span className="text-xs font-medium text-muted-ink">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
