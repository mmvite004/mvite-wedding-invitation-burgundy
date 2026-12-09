import React from 'react';
import { motion } from 'motion/react';
import rosesBackdrop from '../assets/template/roses-backdrop.jpg';
import { LaceEnvelope, type GatePhase } from '../components/LaceEnvelope';
import type { InvitationConfig } from '../config/invitation.config';

interface GateSectionProps {
  config: InvitationConfig;
  phase: GatePhase;
  onOpen: () => void;
}

/**
 * Section 0 — Opening Gate
 * Crisp warm-white floral-lace bridal envelope with a centered botanical
 * burgundy wax seal at the triangle flap tip, over a deep oxblood rose backdrop.
 */
export const GateSection: React.FC<GateSectionProps> = ({
  config,
  phase,
  onOpen,
}) => {
  const { couple, gate } = config;
  const coupleDisplay = `${couple.partnerOne.split(' ')[0]} ${couple.conjunction} ${couple.partnerTwo.split(' ')[0]}`;
  const isFadingOut = phase === 'opened';

  return (
    <section
      aria-label="Invitation Opening Gate"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-5 py-8 overflow-y-auto transition-opacity duration-[1000ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundColor: '#2a060d' }}
    >
      {/* Deep burgundy rose-velvet backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-cover bg-center opacity-32"
        style={{
          backgroundImage: `url(${rosesBackdrop})`,
          filter: 'saturate(0.72) hue-rotate(-8deg) brightness(0.32) contrast(1.18)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(92, 20, 38, 0.38) 0%, rgba(42, 6, 13, 0.9) 72%, #2a060d 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center">
        {/* Double-oval monogram seal */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="w-16 h-20 rounded-[50%] border border-[#c9a87c]/55 p-[3px] flex items-center justify-center mb-6 shadow-[0_8px_20px_rgba(12,1,4,0.45)]"
        >
          <div className="w-full h-full rounded-[50%] border border-[#c9a87c]/35 flex items-center justify-center">
            <span className="font-script text-3xl text-[#f4efe6] leading-none pt-1">
              {couple.monogram}
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-xs sm:text-sm uppercase tracking-[0.28em] text-[#f4efe6]/90 mb-2"
        >
          {gate.kicker}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-[#faf7f1] leading-[1.08] mb-8 px-2"
          style={{
            fontSize: 'clamp(2.5rem, 8.5vw, 4rem)',
            textShadow: '0 4px 18px rgba(15, 2, 5, 0.65)',
          }}
        >
          {coupleDisplay}
        </motion.h1>

        {/* Interactive crisp white lace envelope */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <LaceEnvelope
            coupleLabel={coupleDisplay}
            subtitle={gate.kicker}
            phase={phase}
            onOpen={onOpen}
          />
        </motion.div>

        <motion.button
          type="button"
          onClick={onOpen}
          disabled={phase !== 'sealed'}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-9 min-h-[44px] px-5 font-display text-xs sm:text-sm uppercase tracking-[0.3em] text-[#f4efe6]/90 hover:text-[#c9a87c] transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c9a87c]"
        >
          {gate.instruction}
        </motion.button>
      </div>
    </section>
  );
};
