import React from 'react';
import satinFabric from '../assets/template/satin-fabric.jpg';

interface SilkDividerProps {
  flip?: boolean;
  className?: string;
}

/**
 * Draped burgundy satin/silk fabric transition divider using verified CC0
 * red satin photography graded strictly to #2a060d and #5c1426.
 */
export const SilkDivider: React.FC<SilkDividerProps> = ({
  flip = false,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full h-16 sm:h-20 overflow-hidden select-none ${className}`}
      style={{ transform: flip ? 'scaleY(-1)' : undefined }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center mvite-silk-shimmer"
        style={{
          backgroundImage: `url(${satinFabric})`,
          filter: 'saturate(0.85) hue-rotate(-10deg) brightness(0.42) contrast(1.22)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(42, 6, 13, 0.94) 0%, rgba(92, 20, 38, 0.45) 48%, rgba(42, 6, 13, 0.96) 100%)',
        }}
      />
      {/* Organic satin wave drape edge */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-45"
      >
        <path
          d="M0,48 C240,14 480,68 720,38 C960,8 1200,58 1440,26 L1440,80 L0,80 Z"
          fill="rgba(42, 6, 13, 0.72)"
        />
        <path
          d="M0,48 C240,14 480,68 720,38 C960,8 1200,58 1440,26"
          fill="none"
          stroke="rgba(201, 168, 124, 0.25)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
};
