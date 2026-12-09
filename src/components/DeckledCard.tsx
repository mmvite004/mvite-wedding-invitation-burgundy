import React from 'react';
import paperTexture from '../assets/template/wax-paper.jpg';

interface DeckledCardProps {
  children: React.ReactNode;
  className?: string;
  innerBorder?: boolean;
  variant?: 'ivory' | 'burgundy';
}

/**
 * Luxury cotton-paper stationery card with subtle physical deckled edge
 * shadow, real CC0 parchment grain blend, and optional pressed hairline border.
 */
export const DeckledCard: React.FC<DeckledCardProps> = ({
  children,
  className = '',
  innerBorder = true,
  variant = 'ivory',
}) => {
  const isBurgundy = variant === 'burgundy';

  return (
    <div
      className={`relative ${
        isBurgundy
          ? 'bg-[#5c1426] text-[#f4efe6] shadow-[0_24px_50px_rgba(15,2,5,0.68)]'
          : 'mvite-paper-surface text-[#2a060d] shadow-[0_24px_48px_rgba(18,2,6,0.52)]'
      } ${className}`}
      style={{
        borderRadius: '2px',
      }}
    >
      {/* Subtle organic cotton paper texture from verified CC0 archival letter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${paperTexture})`,
          opacity: isBurgundy ? 0.08 : 0.16,
          mixBlendMode: isBurgundy ? 'soft-light' : 'multiply',
        }}
      />

      {/* Fine deckled paper edge rim highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          boxShadow: isBurgundy
            ? 'inset 0 0 0 1px rgba(201, 168, 124, 0.28), inset 0 0 36px rgba(42, 6, 13, 0.55)'
            : 'inset 0 0 0 1px rgba(169, 163, 155, 0.35), inset 0 0 28px rgba(201, 168, 124, 0.12)',
        }}
      />

      {innerBorder && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-3 sm:inset-4 border ${
            isBurgundy ? 'border-[#f4efe6]/35' : 'border-[#c9a87c]/35'
          }`}
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
};
