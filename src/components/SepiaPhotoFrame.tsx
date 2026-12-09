import React, { useState } from 'react';

interface SepiaPhotoFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  objectPosition?: string;
}

/**
 * Renders any client or venue photograph with a consistent warm brown-ivory
 * sepia monochrome grade, oxblood shadow depth, subtle film grain, and an
 * automatic styled fallback if an image fails to load.
 */
export const SepiaPhotoFrame: React.FC<SepiaPhotoFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel = 'Portrait',
  objectPosition = 'center center',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-[#f4efe6] flex items-center justify-center border border-[#c9a87c]/35 ${className}`}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 30%, #c9a87c 0%, transparent 65%), radial-gradient(circle at 75% 80%, #5c1426 0%, transparent 60%)',
          }}
        />
        <span className="relative z-10 font-display text-xs uppercase tracking-[0.22em] text-[#5c1426]/80 px-3 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#2a060d] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover mvite-sepia-photo select-none ${imgClassName}`}
      />
      {/* Warm ivory-brown highlight tint + oxblood shadow glaze (zero green) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, rgba(244, 239, 230, 0.12) 0%, rgba(92, 20, 38, 0.14) 55%, rgba(42, 6, 13, 0.28) 100%)',
          mixBlendMode: 'multiply',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 mvite-film-grain"
      />
    </div>
  );
};
