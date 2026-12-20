import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon: string;
  fallbackTitle: string;
  fallbackTone?: 'navy' | 'green';
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon,
  fallbackTitle,
  fallbackTone = 'navy',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const toneClass =
      fallbackTone === 'green'
        ? 'bg-gradient-to-br from-light-primary to-pharmacy-green text-on-navy'
        : 'bg-gradient-to-br from-navy to-navy-soft text-on-navy';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${toneClass} ${className}`}
      >
        <span className="material-symbols-outlined text-[48px] text-gold" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-title text-title-md text-on-navy/90 max-w-[240px]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
