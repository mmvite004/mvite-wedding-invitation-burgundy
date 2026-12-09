import React from 'react';
import { motion } from 'motion/react';
import { DeckledCard } from '../components/DeckledCard';
import type { InvitationConfig } from '../config/invitation.config';

interface DressCodeSectionProps {
  config: InvitationConfig;
}

/**
 * Section 6 — Dress Code (Optional, controlled via config.sections.showDressCode)
 * Warm-white ivory deckled-edge card with editable dress code title, short note,
 * configurable palette swatches, overlapping burgundy scalloped tag, and
 * champagne-gold metallic tassel.
 */
export const DressCodeSection: React.FC<DressCodeSectionProps> = ({
  config,
}) => {
  if (!config.sections.showDressCode) {
    return null;
  }

  const { dressCode } = config;

  return (
    <section
      id="dress-code"
      aria-label="Dress Code"
      className="relative w-full py-14 sm:py-20 px-4 sm:px-6 bg-[#faf7f1] text-[#2a060d] border-t border-[#c9a87c]/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-md mx-auto pb-12"
      >
        <DeckledCard
          variant="ivory"
          className="px-7 py-10 sm:px-10 sm:py-12 text-center"
        >
          <p className="font-display text-[11px] uppercase tracking-[0.28em] text-[#5c1426]/80 mb-2">
            {dressCode.tagLabel}
          </p>

          <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-[0.2em] text-[#2a060d] mb-4">
            {dressCode.heading}
          </h2>

          <p className="font-body text-sm leading-relaxed text-[#2a060d]/85 max-w-xs mx-auto mb-7">
            {dressCode.note}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {dressCode.swatches.map((swatch) => (
              <div
                key={swatch.label}
                className="flex flex-col items-center gap-1.5"
              >
                <span
                  aria-label={swatch.label}
                  className="w-9 h-9 rounded-full border border-[#c9a87c]/65 shadow-[inset_0_2px_4px_rgba(255,255,255,0.28),0_4px_10px_rgba(42,6,13,0.22)]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-display text-[10px] uppercase tracking-[0.18em] text-[#5c1426]/80">
                  {swatch.label}
                </span>
              </div>
            ))}
          </div>
        </DeckledCard>

        {/* Overlapping burgundy scalloped tag + champagne-gold tassel */}
        <div
          aria-hidden="true"
          className="absolute -bottom-2 right-6 sm:right-10 flex flex-col items-center z-20 select-none"
          style={{
            filter: 'drop-shadow(0 12px 18px rgba(15, 2, 5, 0.45))',
          }}
        >
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <radialGradient id="scallopTagGrad" cx="35%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#721a30" />
                  <stop offset="65%" stopColor="#5c1426" />
                  <stop offset="100%" stopColor="#2a060d" />
                </radialGradient>
              </defs>
              <path
                d="M50,4 C56,4 60,9 66,11 C72,13 77,10 82,15 C87,20 84,25 87,31 C89,37 95,40 96,47 C97,53 91,57 89,63 C87,69 90,74 85,79 C80,84 75,81 69,84 C63,86 60,92 53,93 C47,94 43,88 37,86 C31,84 26,87 21,82 C16,77 19,72 16,66 C14,60 8,57 7,50 C6,44 12,40 14,34 C16,28 13,23 18,18 C23,13 28,16 34,13 C40,11 43,4 50,4 Z"
                fill="url(#scallopTagGrad)"
                stroke="#c9a87c"
                strokeWidth="1.2"
              />
              <circle
                cx="50"
                cy="84"
                r="3"
                fill="#2a060d"
                stroke="#c9a87c"
                strokeWidth="1.4"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center pb-2 px-3 text-center font-display text-[9px] uppercase tracking-[0.18em] text-[#f4efe6] leading-tight">
              {dressCode.tagLabel}
            </span>
          </div>

          <svg viewBox="0 0 32 76" className="w-7 h-16 -mt-3 overflow-visible">
            <defs>
              <linearGradient id="goldTasselGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8d6e43" />
                <stop offset="35%" stopColor="#e5cb9f" />
                <stop offset="65%" stopColor="#c9a87c" />
                <stop offset="100%" stopColor="#7a5e37" />
              </linearGradient>
            </defs>
            <line
              x1="16"
              y1="0"
              x2="16"
              y2="12"
              stroke="#c9a87c"
              strokeWidth="1.8"
            />
            <ellipse cx="16" cy="14" rx="5.5" ry="3.5" fill="url(#goldTasselGrad)" />
            <rect
              x="10.5"
              y="16"
              width="11"
              height="5"
              rx="1.5"
              fill="#a38254"
              stroke="#e5cb9f"
              strokeWidth="0.6"
            />
            <path
              d="M11,21 L6,72 L26,72 L21,21 Z"
              fill="url(#goldTasselGrad)"
            />
            <g stroke="rgba(42,6,13,0.35)" strokeWidth="0.6">
              <line x1="13" y1="22" x2="10" y2="72" />
              <line x1="16" y1="22" x2="16" y2="72" />
              <line x1="19" y1="22" x2="22" y2="72" />
            </g>
          </svg>
        </div>
      </motion.div>
    </section>
  );
};
