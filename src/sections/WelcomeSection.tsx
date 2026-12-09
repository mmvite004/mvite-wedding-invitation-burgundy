import React from 'react';
import { motion } from 'motion/react';
import { DeckledCard } from '../components/DeckledCard';
import type { InvitationConfig } from '../config/invitation.config';

interface WelcomeSectionProps {
  config: InvitationConfig;
}

/**
 * Section 2 — Welcome
 * Airy warm-white / ivory editorial section balancing the deep burgundy Hero,
 * featuring clean serif invitation wording with zero decorative flower/heart clutter.
 */
export const WelcomeSection: React.FC<WelcomeSectionProps> = ({ config }) => {
  const { couple, welcome } = config;

  return (
    <section
      id="welcome"
      aria-label="Welcome Message"
      className="relative w-full py-14 sm:py-20 px-4 sm:px-6 bg-[#faf7f1] text-[#2a060d] border-y border-[#c9a87c]/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-md mx-auto"
      >
        <DeckledCard
          variant="ivory"
          className="px-7 py-11 sm:px-11 sm:py-14 text-center"
        >
          <p className="font-display text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#5c1426]/85 mb-2">
            {couple.hostsLine}
          </p>

          <h2 className="font-script text-4xl sm:text-5xl text-[#2a060d] mb-5 leading-none">
            {welcome.heading}
          </h2>

          <div className="w-10 h-px bg-[#c9a87c] mx-auto mb-6" />

          <p className="font-body text-sm sm:text-[15px] leading-[1.82] text-[#2a060d]/90 max-w-sm mx-auto">
            {welcome.message}
          </p>

          <p className="mt-7 font-script text-3xl sm:text-4xl text-[#5c1426] leading-none">
            {welcome.signature}
          </p>
        </DeckledCard>
      </motion.div>
    </section>
  );
};
