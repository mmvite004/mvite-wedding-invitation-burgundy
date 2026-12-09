import React, { useId } from 'react';

interface WaxSealProps {
  monogram?: string;
  variant?: 'monogram' | 'botanical';
  size?: 'sm' | 'md' | 'lg';
  tone?: 'burgundy' | 'gold';
  className?: string;
}

const SIZE_MAP = {
  sm: 54,
  md: 78,
  lg: 98,
};

/**
 * Photorealistic wax seal with organic molten perimeter, glossy specular
 * highlight, recessed inner stamp dish, and embossed monogram or botanical relief.
 */
export const WaxSeal: React.FC<WaxSealProps> = ({
  monogram = 'SK',
  variant = 'monogram',
  size = 'md',
  tone = 'burgundy',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const px = SIZE_MAP[size];
  const isGold = tone === 'gold';
  const displayMonogram = monogram.trim().slice(0, 3) || 'M';

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{
        width: px,
        height: px,
        filter: 'drop-shadow(0 7px 10px rgba(22, 2, 7, 0.38)) drop-shadow(0 1px 2px rgba(22, 2, 7, 0.35))',
      }}
    >
      <svg
        viewBox="0 0 120 120"
        className="block w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`waxBody-${uid}`} cx="36%" cy="30%" r="68%">
            {isGold ? (
              <>
                <stop offset="0%" stopColor="#e3c99f" />
                <stop offset="45%" stopColor="#c9a87c" />
                <stop offset="82%" stopColor="#947448" />
                <stop offset="100%" stopColor="#6c512d" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#8a233d" />
                <stop offset="42%" stopColor="#5c1426" />
                <stop offset="80%" stopColor="#3c0a16" />
                <stop offset="100%" stopColor="#2a060d" />
              </>
            )}
          </radialGradient>

          <radialGradient id={`waxDish-${uid}`} cx="58%" cy="62%" r="55%">
            {isGold ? (
              <>
                <stop offset="0%" stopColor="#d7ba8d" />
                <stop offset="70%" stopColor="#ad8b5c" />
                <stop offset="100%" stopColor="#7b5e36" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#6b182d" />
                <stop offset="68%" stopColor="#450c1a" />
                <stop offset="100%" stopColor="#2a060d" />
              </>
            )}
          </radialGradient>

          <linearGradient id={`waxRim-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="rgba(250, 247, 241, 0.34)" />
            <stop offset="45%" stopColor="rgba(250, 247, 241, 0.03)" />
            <stop offset="100%" stopColor="rgba(42, 6, 13, 0.55)" />
          </linearGradient>
        </defs>

        {/* Organic molten wax outer perimeter */}
        <path
          d="M60 4 C72 4, 83 7, 92 14 C102 22, 113 33, 115 47 C117 59, 115 73, 108 85 C101 97, 92 109, 78 113 C66 117, 52 117, 40 112 C26 106, 13 96, 8 81 C4 68, 5 52, 10 38 C16 24, 27 12, 41 7 C47 5, 53 4, 60 4 Z"
          fill={`url(#waxBody-${uid})`}
          stroke={isGold ? 'rgba(250,247,241,0.28)' : 'rgba(201,168,124,0.22)'}
          strokeWidth="0.8"
        />

        {/* Glossy outer bevel highlight */}
        <path
          d="M60 7 C71 7, 81 10, 89 16 C99 23, 109 34, 111 47 C113 59, 111 72, 105 83 C98 94, 89 105, 76 109 C65 113, 52 113, 41 108 C28 103, 16 93, 12 80 C8 68, 9 52, 14 40 C19 27, 29 16, 42 10 C48 8, 54 7, 60 7 Z"
          fill="none"
          stroke={`url(#waxRim-${uid})`}
          strokeWidth="2.2"
        />

        {/* Recessed circular stamp basin */}
        <circle
          cx="60"
          cy="60"
          r="35"
          fill={`url(#waxDish-${uid})`}
          stroke={isGold ? 'rgba(108,81,45,0.65)' : 'rgba(26,3,8,0.8)'}
          strokeWidth="2.2"
        />

        {/* Crisp inner raised gold/wax ring */}
        <circle
          cx="60"
          cy="60"
          r="31.5"
          fill="none"
          stroke={isGold ? 'rgba(250,247,241,0.4)' : 'rgba(201,168,124,0.46)'}
          strokeWidth="0.9"
        />

        {variant === 'botanical' && (
          <g
            fill="none"
            stroke={isGold ? '#4d3618' : '#c9a87c'}
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          >
            <path d="M60 82 C60 66, 59 52, 60 36" />
            <path d="M60 70 C50 67, 44 61, 43 54 C51 55, 57 60, 60 67" />
            <path d="M60 63 C70 60, 76 54, 77 47 C69 48, 63 53, 60 60" />
            <path d="M60 54 C51 51, 46 46, 46 40 C53 41, 58 45, 60 51" />
            <path d="M60 46 C68 44, 72 39, 73 34 C66 35, 62 39, 60 44" />
            <ellipse cx="60" cy="33" rx="3" ry="5" />
          </g>
        )}

        {/* Specular studio light reflection */}
        <ellipse
          cx="43"
          cy="34"
          rx="14"
          ry="6"
          transform="rotate(-28 43 34)"
          fill="rgba(250, 247, 241, 0.14)"
        />
      </svg>

      {variant === 'monogram' && (
        <span
          className="absolute inset-0 flex items-center justify-center font-script tracking-tight pointer-events-none"
          style={{
            fontSize: size === 'lg' ? '2rem' : size === 'md' ? '1.6rem' : '1.15rem',
            color: isGold ? '#5b401f' : '#c9a87c',
            textShadow: isGold
              ? '0 1px 0 rgba(250,247,241,0.45)'
              : '0 1px 1px rgba(24,2,7,0.85), 0 -0.5px 0 rgba(244,239,230,0.22)',
          }}
        >
          {displayMonogram}
        </span>
      )}
    </div>
  );
};
