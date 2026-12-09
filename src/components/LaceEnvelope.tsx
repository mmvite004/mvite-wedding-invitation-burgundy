import React from 'react';
import { motion } from 'motion/react';
import { WaxSeal } from './WaxSeal';

export type GatePhase = 'sealed' | 'opening' | 'opened';

interface LaceEnvelopeProps {
  coupleLabel: string;
  subtitle: string;
  phase: GatePhase;
  onOpen: () => void;
}

/**
 * Timings (seconds) for the opening choreography.
 * App.tsx reads OPEN_SEQUENCE_MS so the gate fade always starts after the
 * card has finished rising.
 */
export const OPEN_TIMING = {
  seal: { delay: 0, duration: 0.45 },
  flap: { delay: 0.32, duration: 0.95 },
  card: { delay: 1.0, duration: 1.15 },
} as const;

export const OPEN_SEQUENCE_MS = Math.round(
  (OPEN_TIMING.card.delay + OPEN_TIMING.card.duration + 0.35) * 1000,
);

const SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SOFT: [number, number, number, number] = [0.65, 0, 0.35, 1];

/* Envelope geometry — one 420 x 280 coordinate space shared by every layer,
   so the flap tip, the pocket folds and the wax seal always line up exactly. */
const W = 420;
const H = 280;
const TIP_X = W / 2; // 210 — exact horizontal centre
const TIP_Y = H / 2; // 140 — exact vertical centre

/* Single paper colour. Same warm white as the invitation cards. */
const PAPER = '#faf7f1';
const PAPER_LIGHT = '#fdfbf7';
const PAPER_SHADE = '#f1ebdf';
const FOLD = 'rgba(122, 98, 62, 0.20)';

const SEAL_SIZE = 78;

export const LaceEnvelope: React.FC<LaceEnvelopeProps> = ({
  coupleLabel,
  subtitle,
  phase,
  onOpen,
}) => {
  const isOpening = phase === 'opening' || phase === 'opened';
  const { seal, flap, card } = OPEN_TIMING;

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={isOpening}
      aria-label={`Open wedding invitation for ${coupleLabel}`}
      className="group relative block w-full max-w-[356px] sm:max-w-[408px] mx-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#2a060d] disabled:cursor-default"
      style={{ perspective: '1400px' }}
    >
      {/* Soft contact shadow on the "table" — grows slightly as the card leaves */}
      <motion.div
        aria-hidden="true"
        className="absolute left-[6%] right-[6%] -bottom-5 h-8 rounded-[50%] bg-black/60 blur-2xl"
        animate={{ opacity: isOpening ? 0.35 : 0.7, scaleX: isOpening ? 1.06 : 1 }}
        transition={{ duration: 0.9, ease: SILK }}
      />

      <div
        className="relative w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.012] group-disabled:group-hover:scale-100"
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        {/* 1 — Back panel (visible only once the flap is open) */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 block w-full h-full"
          style={{ zIndex: 1, filter: 'drop-shadow(0 26px 40px rgba(8, 0, 3, 0.55))' }}
        >
          <rect width={W} height={H} rx="3" fill={PAPER_SHADE} />
        </svg>

        {/* 2 — Invitation card, sits inside the pocket and slides out upward */}
        <motion.div
          aria-hidden="true"
          className="absolute left-[7%] right-[7%] top-[8%] bottom-[10%] rounded-[2px] border border-[#c9a87c]/55 flex items-center justify-center"
          style={{
            zIndex: 5,
            background: `linear-gradient(180deg, ${PAPER_LIGHT} 0%, ${PAPER} 100%)`,
            boxShadow: '0 -6px 22px rgba(42, 6, 13, 0.22)',
          }}
          initial={false}
          animate={{
            y: isOpening ? '-62%' : '0%',
            scale: isOpening ? 1.03 : 0.985,
          }}
          transition={{
            y: { delay: isOpening ? card.delay : 0, duration: card.duration, ease: SILK },
            scale: { delay: isOpening ? card.delay : 0, duration: card.duration, ease: SILK },
          }}
        >
          <div className="w-[calc(100%-14px)] h-[calc(100%-14px)] border border-[#c9a87c]/40 flex flex-col items-center justify-center px-3 text-center">
            <span className="font-display text-[10px] uppercase tracking-[0.28em] text-[#5c1426]/85">
              {subtitle}
            </span>
            <span className="font-script text-3xl sm:text-4xl text-[#2a060d] mt-1 leading-none">
              {coupleLabel}
            </span>
            <span className="mt-3 h-px w-12 bg-[#c9a87c]/70" />
          </div>
        </motion.div>

        {/* 3 — Front pocket: two side wings + bottom wing, all meeting at the exact centre */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 block w-full h-full"
          style={{ zIndex: 10 }}
        >
          <defs>
            <linearGradient id="pocketSide" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f6f1e7" />
              <stop offset="1" stopColor={PAPER} />
            </linearGradient>
            <linearGradient id="pocketSideR" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#f6f1e7" />
              <stop offset="1" stopColor={PAPER} />
            </linearGradient>
            <linearGradient id="pocketBottom" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor={PAPER_LIGHT} />
              <stop offset="1" stopColor={PAPER} />
            </linearGradient>
          </defs>
          <polygon points={`0,0 ${TIP_X},${TIP_Y} 0,${H}`} fill="url(#pocketSide)" />
          <polygon points={`${W},0 ${TIP_X},${TIP_Y} ${W},${H}`} fill="url(#pocketSideR)" />
          <polygon points={`0,${H} ${TIP_X},${TIP_Y} ${W},${H}`} fill="url(#pocketBottom)" />
          {/* Fold lines */}
          <polyline points={`0,0 ${TIP_X},${TIP_Y} ${W},0`} fill="none" stroke={FOLD} strokeWidth="0.8" />
          <polyline points={`0,${H} ${TIP_X},${TIP_Y} ${W},${H}`} fill="none" stroke={FOLD} strokeWidth="0.9" />
          {/* Pressed gold hairline just inside the paper edge */}
          <rect
            x="5" y="5" width={W - 10} height={H - 10} rx="2"
            fill="none" stroke="rgba(201, 168, 124, 0.38)" strokeWidth="0.7"
          />
        </svg>

        {/* 4 — V flap. Hinged on the top edge, tip lands exactly on the centre point. */}
        <motion.div
          aria-hidden="true"
          className="absolute left-0 top-0 w-full origin-top"
          style={{
            height: `${(TIP_Y / H) * 100}%`,
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
          initial={false}
          animate={{
            rotateX: isOpening ? 180 : 0,
            // above the pocket while closed, tucked behind the card once it has swung past vertical
            zIndex: isOpening ? [20, 20, 3, 3] : 20,
          }}
          transition={{
            rotateX: { delay: isOpening ? flap.delay : 0, duration: flap.duration, ease: SOFT },
            zIndex: {
              delay: isOpening ? flap.delay : 0,
              duration: flap.duration,
              times: [0, 0.49, 0.5, 1],
              ease: 'linear',
            },
          }}
        >
          {/* Outside of the flap */}
          <svg
            viewBox={`0 0 ${W} ${TIP_Y}`}
            className="absolute inset-0 block w-full h-full overflow-visible"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          >
            <defs>
              <linearGradient id="flapOut" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={PAPER_LIGHT} />
                <stop offset="1" stopColor={PAPER} />
              </linearGradient>
            </defs>
            <polygon points={`0,0 ${W},0 ${TIP_X},${TIP_Y}`} fill="url(#flapOut)" />
            <polyline
              points={`0,0 ${TIP_X},${TIP_Y} ${W},0`}
              fill="none"
              stroke="rgba(122, 98, 62, 0.28)"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            {/* Inset stitched line echoing the flap edge */}
            <polyline
              points={`14,3 ${TIP_X},${TIP_Y - 11} ${W - 14},3`}
              fill="none"
              stroke="rgba(201, 168, 124, 0.55)"
              strokeWidth="0.8"
              strokeDasharray="2.5 3"
              strokeLinejoin="round"
            />
          </svg>

          {/* Inside of the flap (seen once it has opened) */}
          <svg
            viewBox={`0 0 ${W} ${TIP_Y}`}
            className="absolute inset-0 block w-full h-full overflow-visible"
            style={{
              transform: 'rotateX(180deg)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <defs>
              <linearGradient id="flapIn" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor={PAPER_SHADE} />
                <stop offset="1" stopColor="#e9e1d2" />
              </linearGradient>
            </defs>
            <polygon points={`0,0 ${W},0 ${TIP_X},${TIP_Y}`} fill="url(#flapIn)" />
            <polyline
              points={`0,0 ${TIP_X},${TIP_Y} ${W},0`}
              fill="none"
              stroke="rgba(122, 98, 62, 0.28)"
              strokeWidth="0.9"
            />
          </svg>
        </motion.div>

        {/* 5 — Wax seal. Pinned to the exact centre with negative margins (not a
               transform), so its animation can never shift its resting position. */}
        <div
          aria-hidden="true"
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
            width: SEAL_SIZE,
            height: SEAL_SIZE,
            marginLeft: -SEAL_SIZE / 2,
            marginTop: -SEAL_SIZE / 2,
            zIndex: 30,
          }}
        >
          <motion.div
            className="w-full h-full"
            initial={false}
            animate={{
              y: isOpening ? [0, -5, -14] : 0,
              scale: isOpening ? [1, 1.07, 0.92] : 1,
              opacity: isOpening ? [1, 1, 0] : 1,
            }}
            transition={{
              duration: seal.duration,
              delay: isOpening ? seal.delay : 0,
              times: [0, 0.35, 1],
              ease: SILK,
            }}
          >
            <WaxSeal variant="botanical" size="md" tone="burgundy" />
          </motion.div>
        </div>
      </div>
    </button>
  );
};
