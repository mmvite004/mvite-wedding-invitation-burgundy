import React from 'react';
import { motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import rosesBackdrop from '../assets/template/roses-backdrop.jpg';
import vinylDiscImg from '../assets/template/vinyl-record.jpg';
import {
  BaroquePewterFrame,
  LaceOvalFrame,
} from '../components/DecorativeFrame';
import { SepiaPhotoFrame } from '../components/SepiaPhotoFrame';
import type { InvitationConfig } from '../config/invitation.config';

interface HeroSectionProps {
  config: InvitationConfig;
  isRevealed: boolean;
  hasAudio: boolean;
  isPlaying: boolean;
  onToggleAudio: () => void;
}

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

/**
 * Section 1 — Hero Collage
 * Overlapping six-object editorial stationery arrangement with crisp readable
 * text, zero obstructed typography, and staggered post-gate animations:
 *   1. Decorative silver / pewter baroque frame
 *   2. Tilted 3-frame warm-sepia couple photo strip
 *   3. Embossed ivory calla-lily Save the Date card
 *   4. Ornate ivory lace oval couple photo frame
 *   5. Vinyl record with couple photo center label
 *   6. Scalloped burgundy heart badge with champagne-gold embossed date
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  isRevealed,
  hasAudio,
  isPlaying,
  onToggleAudio,
}) => {
  const { couple, event, hero, location, images } = config;
  const coupleFullLabel = `${couple.partnerOne} & ${couple.partnerTwo}`;

  return (
    <section
      id="hero"
      aria-label="Wedding Invitation Hero"
      className="relative w-full overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 px-4"
      style={{ backgroundColor: '#2a060d' }}
    >
      {/* Seamless deep burgundy rose-velvet backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-28"
        style={{
          backgroundImage: `url(${rosesBackdrop})`,
          filter: 'saturate(0.7) hue-rotate(-8deg) brightness(0.28) contrast(1.18)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 38%, rgba(92, 20, 38, 0.34) 0%, rgba(42, 6, 13, 0.92) 72%, #2a060d 100%)',
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.65, ease: EASE_LUXURY }}
          className="font-display text-sm sm:text-base uppercase tracking-[0.32em] text-[#f4efe6]/95 mb-7 sm:mb-9"
        >
          {hero.kicker}
        </motion.p>

        {/* Six-object editorial stationery stage */}
        <div className="relative w-[334px] h-[468px] sm:w-[440px] sm:h-[578px] mx-auto select-none">
          {/* 1. Decorative silver / pewter baroque frame (back plane) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={
              isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }
            }
            transition={{ duration: 0.75, delay: 0.05, ease: EASE_LUXURY }}
            className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[214px] h-[310px] sm:w-[274px] sm:h-[392px] z-10"
          >
            <BaroquePewterFrame className="w-full h-full" />
          </motion.div>

          {/* 2. Tilted 3-frame warm-sepia couple photo strip (upper left, clear of card text) */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: -12, rotate: -10 }}
            animate={
              isRevealed
                ? { opacity: 1, x: 0, y: 0, rotate: -6 }
                : { opacity: 0, x: -24, y: -12, rotate: -10 }
            }
            transition={{ duration: 0.8, delay: 0.14, ease: EASE_LUXURY }}
            whileHover={{ rotate: -3, scale: 1.02 }}
            className="absolute left-[1%] sm:left-[3%] top-[3%] w-[104px] sm:w-[132px] bg-[#faf7f1] p-[6px] sm:p-[8px] pb-[9px] sm:pb-[11px] shadow-[0_18px_36px_rgba(14,2,5,0.72)] z-20"
          >
            <div className="flex flex-col gap-[5px] sm:gap-[7px]">
              {images.photoStrip.slice(0, 3).map((src, idx) => (
                <SepiaPhotoFrame
                  key={idx}
                  src={src}
                  alt={`${coupleFullLabel} portrait ${idx + 1}`}
                  fallbackLabel={`Moment ${idx + 1}`}
                  objectPosition="center 22%"
                  className="w-full aspect-[1.24/1]"
                />
              ))}
            </div>
          </motion.div>

          {/* 3. Embossed calla-lily ivory card (upper right — high contrast, fully unobstructed) */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: -10, rotate: 7 }}
            animate={
              isRevealed
                ? { opacity: 1, x: 0, y: 0, rotate: 3 }
                : { opacity: 0, x: 24, y: -10, rotate: 7 }
            }
            transition={{ duration: 0.85, delay: 0.22, ease: EASE_LUXURY }}
            className="absolute right-[1%] sm:right-[2%] top-[4%] w-[198px] sm:w-[248px] min-h-[256px] sm:min-h-[314px] mvite-paper-surface px-4 py-6 sm:px-6 sm:py-8 shadow-[0_22px_44px_rgba(14,2,5,0.72)] z-25 flex flex-col items-center justify-center text-center"
            style={{
              clipPath:
                'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)',
            }}
          >
            {/* Subtle embossed calla-lily reliefs in ivory-on-ivory shading */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 290"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
            >
              <defs>
                <linearGradient id="embossIvoryL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#ebe3d5" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#cfc4b2" stopOpacity="0.48" />
                </linearGradient>
              </defs>
              <path
                d="M18,285 C22,225 24,175 20,125 C8,112 4,84 14,52 C24,28 42,18 46,32 C48,48 34,88 28,126 C31,175 29,230 25,285 Z"
                fill="url(#embossIvoryL)"
                stroke="rgba(169,163,155,0.3)"
                strokeWidth="0.7"
              />
              <path
                d="M202,285 C198,225 196,175 200,125 C212,112 216,84 206,52 C196,28 178,18 174,32 C172,48 186,88 192,126 C189,175 191,230 195,285 Z"
                fill="url(#embossIvoryL)"
                stroke="rgba(169,163,155,0.3)"
                strokeWidth="0.7"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center w-full pb-4">
              {/* Oval monogram seal */}
              <div className="w-9 h-11 sm:w-11 sm:h-14 rounded-[50%] border border-[#5c1426]/65 p-[2px] flex items-center justify-center mb-2.5 bg-[#faf7f1]/75">
                <div className="w-full h-full rounded-[50%] border border-[#5c1426]/35 flex items-center justify-center">
                  <span className="font-script text-lg sm:text-xl text-[#2a060d] leading-none pt-0.5">
                    {couple.monogram}
                  </span>
                </div>
              </div>

              <p className="font-display text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#5c1426] mb-1.5">
                {hero.cardSubtitle}
              </p>

              <p
                className="font-script text-[#2a060d] leading-[1.08] w-full break-words"
                style={{ fontSize: 'clamp(1.45rem, 3.8vw, 1.95rem)' }}
              >
                {couple.partnerOne}
              </p>
              <span className="font-display text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#5c1426] my-0.5">
                {couple.conjunction === '&' ? 'and' : couple.conjunction}
              </span>
              <p
                className="font-script text-[#2a060d] leading-[1.08] w-full break-words"
                style={{ fontSize: 'clamp(1.45rem, 3.8vw, 1.95rem)' }}
              >
                {couple.partnerTwo}
              </p>
            </div>
          </motion.div>

          {/* 5. Vinyl record with couple photo center label (lower right) */}
          <motion.div
            initial={{ opacity: 0, x: 20, y: 20, rotate: -18 }}
            animate={
              isRevealed
                ? { opacity: 1, x: 0, y: 0, rotate: 0 }
                : { opacity: 0, x: 20, y: 20, rotate: -18 }
            }
            transition={{ duration: 0.9, delay: 0.3, ease: EASE_LUXURY }}
            className="absolute right-[8%] sm:right-[9%] bottom-[6%] w-[150px] h-[150px] sm:w-[192px] sm:h-[192px] rounded-full z-25 shadow-[0_18px_36px_rgba(10,1,3,0.8)]"
          >
            <div
              className={`relative w-full h-full rounded-full overflow-hidden border border-[#a9a39b]/25 transition-transform duration-700 ${
                isPlaying ? 'animate-[spin_14s_linear_infinite]' : ''
              }`}
              style={{
                background:
                  'repeating-radial-gradient(circle at center, #140408 0px, #140408 2px, #250a11 3px, #160509 4px)',
              }}
            >
              <img
                src={vinylDiscImg}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-28 mix-blend-screen grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 35deg, transparent 0deg, rgba(244,239,230,0.14) 26deg, transparent 60deg, transparent 180deg, rgba(244,239,230,0.1) 210deg, transparent 245deg)',
                }}
              />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] rounded-full overflow-hidden border-2 border-[#c9a87c]/55 shadow-[inset_0_0_12px_rgba(42,6,13,0.6)]">
                <SepiaPhotoFrame
                  src={images.vinylLabel}
                  alt={`${coupleFullLabel} vinyl portrait`}
                  fallbackLabel={couple.monogram}
                  className="w-full h-full"
                />
              </div>
            </div>

            {hasAudio ? (
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#faf7f1]/92 text-[#2a060d] shadow-md flex items-center justify-center hover:bg-[#c9a87c] transition-colors cursor-pointer z-30"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>
            ) : (
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#2a060d] border border-[#c9a87c]/65 shadow-inner z-30"
              />
            )}
          </motion.div>

          {/* 4. Ornate ivory lace oval photo frame (lower left, foreground) */}
          <motion.div
            initial={{ opacity: 0, x: -18, y: 24, scale: 0.94 }}
            animate={
              isRevealed
                ? { opacity: 1, x: 0, y: 0, scale: 1 }
                : { opacity: 0, x: -18, y: 24, scale: 0.94 }
            }
            transition={{ duration: 0.85, delay: 0.34, ease: EASE_LUXURY }}
            whileHover={{ scale: 1.02 }}
            className="absolute left-[1%] sm:left-[3%] bottom-[3%] w-[184px] h-[222px] sm:w-[230px] sm:h-[278px] z-30"
          >
            <LaceOvalFrame className="w-full h-full">
              <SepiaPhotoFrame
                src={images.laceOval}
                alt={`${coupleFullLabel} framed portrait`}
                fallbackLabel={coupleFullLabel}
                className="w-full h-full"
              />
            </LaceOvalFrame>
          </motion.div>

          {/* 6. Scalloped burgundy heart badge (positioned lower-right so card names stay 100% clear) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, rotate: -10 }}
            animate={
              isRevealed
                ? { opacity: 1, scale: 1, rotate: -4 }
                : { opacity: 0, scale: 0.82, rotate: -10 }
            }
            transition={{ duration: 0.75, delay: 0.44, ease: EASE_LUXURY }}
            className="absolute right-[0%] sm:right-[1%] top-[51%] w-[114px] h-[106px] sm:w-[138px] sm:h-[126px] z-35 flex items-center justify-center"
            style={{
              filter: 'drop-shadow(0 14px 24px rgba(12, 1, 4, 0.74))',
            }}
          >
            <svg
              viewBox="0 0 160 148"
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="heartBadgeGrad" cx="38%" cy="32%" r="72%">
                  <stop offset="0%" stopColor="#721b31" />
                  <stop offset="55%" stopColor="#5c1426" />
                  <stop offset="100%" stopColor="#350813" />
                </radialGradient>
              </defs>
              <path
                d="M80 28 C66 8 36 6 20 26 C4 46 8 78 30 100 C48 118 68 132 80 142 C92 132 112 118 130 100 C152 78 156 46 140 26 C124 6 94 8 80 28 Z"
                fill="url(#heartBadgeGrad)"
                stroke="#c9a87c"
                strokeWidth="2.5"
                strokeDasharray="3 3"
              />
              <path
                d="M80 34 C68 16 40 14 26 32 C12 50 16 78 36 98 C52 114 69 126 80 135 C91 126 108 114 124 98 C144 78 148 50 134 32 C120 14 92 16 80 34 Z"
                fill="none"
                stroke="rgba(201, 168, 124, 0.55)"
                strokeWidth="0.9"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center pb-2 font-display text-sm sm:text-lg tracking-[0.14em] text-[#faf7f1] font-medium tabular-nums">
              {event.shortDate}
            </span>
          </motion.div>
        </div>

        {/* High-contrast ceremony date, venue, address & time block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.75, delay: 0.5, ease: EASE_LUXURY }}
          className="mt-8 sm:mt-10 flex flex-col items-center max-w-md px-6 py-4 rounded-sm"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(42, 6, 13, 0.84) 0%, rgba(42, 6, 13, 0.45) 70%, transparent 100%)',
          }}
        >
          <p className="font-display text-sm sm:text-base uppercase tracking-[0.26em] text-[#faf7f1]">
            {event.dayAndDateLabel}
          </p>

          <h2
            className="font-script text-[#faf7f1] leading-[1.08] mt-1 mb-3 px-2"
            style={{
              fontSize: 'clamp(2.4rem, 7.5vw, 3.6rem)',
              textWrap: 'balance',
            }}
          >
            {location.venueName}
          </h2>

          <div className="space-y-0.5 font-display text-xs sm:text-sm uppercase tracking-[0.2em] text-[#f4efe6]/95">
            {location.addressLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          <p className="mt-4 font-display text-xs sm:text-sm uppercase tracking-[0.26em] text-[#c9a87c]">
            {event.timeLabel}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
