import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#ebdfd0] via-[#e2d1bc] to-[#d6bfa4] dark:from-[#27221e] dark:via-[#2f2620] dark:to-[#3b2d24] text-[#5e4d3f] dark:text-[#d8c4ae] p-6 text-center ${className}`}
      >
        <UtensilsCrossed className="h-7 w-7 opacity-70" strokeWidth={1.5} aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-display text-base font-medium leading-snug">
            {fallbackLabel ?? alt}
          </p>
          <p className="text-xs opacity-75">Editable image slot</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
