import React from 'react';
import { motion } from 'motion/react';
import rosePetals from '../assets/template/rose-petals.jpg';
import { CountdownTimer } from '../components/CountdownTimer';
import { WaxSeal } from '../components/WaxSeal';
import type { InvitationConfig } from '../config/invitation.config';

interface CountdownSectionProps {
  config: InvitationConfig;
}

/**
 * Section 3 — Countdown
 * Live timezone-aware wedding countdown (Days, Hours, Minutes) displayed
 * in crisp ivory typography over deep burgundy velvet texture.
 */
export const CountdownSection: React.FC<CountdownSectionProps> = ({
  config,
}) => {
  const { event, countdown } = config;

  return (
    <section
      id="countdown"
      aria-label="Wedding Countdown"
      className="relative w-full py-16 sm:py-22 px-4 overflow-hidden"
      style={{ backgroundColor: '#2a060d' }}
    >
      {/* Deep burgundy velvet surface texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url(${rosePetals})`,
          filter: 'saturate(0.75) hue-rotate(-10deg) brightness(0.28) contrast(1.22)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(92, 20, 38, 0.45) 0%, rgba(42, 6, 13, 0.94) 72%, #2a060d 100%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-lg mx-auto flex flex-col items-center text-center"
      >
        <div className="mb-6 opacity-90">
          <WaxSeal variant="botanical" tone="gold" size="sm" />
        </div>

        <p className="font-display text-xs sm:text-sm uppercase tracking-[0.32em] text-[#c9a87c] mb-5">
          {countdown.heading}
        </p>

        <CountdownTimer
          isoDateTime={event.isoDateTime}
          timezone={event.timezone}
          labels={countdown.labels}
          completedMessage={countdown.completedMessage}
        />
      </motion.div>
    </section>
  );
};
