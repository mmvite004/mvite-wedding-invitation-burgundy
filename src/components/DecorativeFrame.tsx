import React from 'react';
import baroqueFramePng from '../assets/template/baroque-frame.png';
import vintageLace from '../assets/template/vintage-lace.jpg';

interface BaroquePewterFrameProps {
  className?: string;
}

/**
 * Ornate antique silver/pewter baroque frame positioned behind the Hero Collage,
 * built from verified CC0 frame detail graded strictly to pewter (#a9a39b)
 * and warm ivory highlights.
 */
export const BaroquePewterFrame: React.FC<BaroquePewterFrameProps> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`relative select-none pointer-events-none ${className}`}
      style={{
        filter: 'drop-shadow(0 24px 36px rgba(15, 2, 5, 0.78))',
      }}
    >
      {/* Brushed pewter mirror border */}
      <div
        className="relative w-full h-full rounded-[14px] p-[12px]"
        style={{
          background:
            'linear-gradient(135deg, #d7d1c8 0%, #a9a39b 26%, #6e6761 52%, #c9c3ba 76%, #888078 100%)',
          boxShadow:
            'inset 0 2px 3px rgba(250,247,241,0.55), inset 0 -2px 4px rgba(42,6,13,0.45)',
        }}
      >
        {/* Inner stepped silver molding */}
        <div
          className="w-full h-full rounded-[8px] p-[8px]"
          style={{
            background:
              'linear-gradient(315deg, #b8b2aa 0%, #7d7670 48%, #d4cec6 100%)',
            boxShadow:
              'inset 0 2px 8px rgba(24,3,8,0.45), 0 1px 0 rgba(250,247,241,0.35)',
          }}
        >
          {/* Reflective pewter mirror glass */}
          <div
            className="w-full h-full rounded-[4px]"
            style={{
              background:
                'linear-gradient(155deg, rgba(244,239,230,0.36) 0%, rgba(169,163,155,0.22) 38%, rgba(42,6,13,0.42) 72%, rgba(201,168,124,0.18) 100%)',
              boxShadow: 'inset 0 0 24px rgba(42, 6, 13, 0.55)',
            }}
          />
        </div>
      </div>

      {/* Ornate baroque crest top & bottom */}
      <img
        src={baroqueFramePng}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute -top-8 left-1/2 -translate-x-1/2 w-[92%] h-auto opacity-90"
        style={{
          filter: 'grayscale(100%) brightness(1.35) contrast(1.18) sepia(12%)',
        }}
      />
      <img
        src={baroqueFramePng}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 rotate-180 w-[92%] h-auto opacity-90"
        style={{
          filter: 'grayscale(100%) brightness(1.3) contrast(1.18) sepia(12%)',
        }}
      />
    </div>
  );
};

interface LaceOvalFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Ornate ivory sculpted lace oval portrait frame with realistic relief shadows
 * and CC0 vintage lace texture overlay.
 */
export const LaceOvalFrame: React.FC<LaceOvalFrameProps> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={`relative select-none ${className}`}
      style={{
        filter: 'drop-shadow(0 18px 28px rgba(15, 2, 5, 0.72))',
      }}
    >
      {/* Outer scalloped porcelain/lace rim */}
      <div
        className="relative w-full h-full rounded-[50%] p-[16px] sm:p-[19px]"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, #faf7f1 0%, #f4efe6 55%, #dcd3c4 100%)',
          boxShadow:
            'inset 0 2px 4px rgba(255,255,255,0.85), inset 0 -4px 10px rgba(42,6,13,0.18)',
        }}
      >
        {/* Real CC0 floral lace texture etched into frame border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[50%] bg-cover bg-center opacity-50"
          style={{
            backgroundImage: `url(${vintageLace})`,
            filter: 'invert(1) brightness(1.04) sepia(20%) contrast(0.95)',
            mixBlendMode: 'multiply',
          }}
        />

        {/* Delicate beaded inner ivory molding */}
        <div
          className="relative w-full h-full rounded-[50%] p-[4px] border border-[#c9a87c]/55"
          style={{
            boxShadow:
              'inset 0 3px 10px rgba(42, 6, 13, 0.35), 0 0 0 2px rgba(250, 247, 241, 0.85)',
          }}
        >
          <div className="w-full h-full rounded-[50%] overflow-hidden bg-[#2a060d]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
