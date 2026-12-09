import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { DeckledCard } from '../components/DeckledCard';
import { SepiaPhotoFrame } from '../components/SepiaPhotoFrame';
import { SilkDivider } from '../components/SilkDivider';
import { WaxSeal } from '../components/WaxSeal';
import type { InvitationConfig } from '../config/invitation.config';

interface LocationSectionProps {
  config: InvitationConfig;
  safeMapUrl: string | null;
}

/**
 * Section 4 — Location
 * Luminous warm-white editorial section framed by draped burgundy silk waves,
 * presenting the textured ivory venue card with golden crest, warm-sepia
 * venue photograph, address, and external map link.
 */
export const LocationSection: React.FC<LocationSectionProps> = ({
  config,
  safeMapUrl,
}) => {
  const { location, images } = config;

  return (
    <section
      id="location"
      aria-label="Ceremony & Reception Location"
      className="relative w-full overflow-hidden bg-[#faf7f1] text-[#2a060d]"
    >
      <SilkDivider />

      <div className="relative py-14 sm:py-20 px-4 sm:px-6 max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 max-w-sm mx-auto"
        >
          {/* Gold botanical wax seal crest anchoring top of venue card */}
          <div className="flex justify-center -mb-7 relative z-30">
            <WaxSeal variant="botanical" tone="gold" size="sm" />
          </div>

          <DeckledCard
            variant="ivory"
            className="pt-11 pb-8 px-6 sm:px-8 text-center"
          >
            <p className="font-display text-[11px] uppercase tracking-[0.28em] text-[#5c1426]/85 mb-1">
              {location.sectionLabel}
            </p>

            <h2
              className="font-script text-[#2a060d] leading-[1.08] mb-5"
              style={{
                fontSize: 'clamp(2.2rem, 7vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              {location.venueName}
            </h2>

            {/* Warm sepia venue photograph */}
            <div className="mb-5 p-1.5 bg-[#ffffff] border border-[#c9a87c]/40 shadow-sm">
              <SepiaPhotoFrame
                src={images.venue}
                alt={`${location.venueName} venue photograph`}
                fallbackLabel={location.venueName}
                className="w-full aspect-[4/3]"
              />
            </div>

            <div className="space-y-0.5 font-body text-xs sm:text-sm text-[#2a060d]/85 mb-5">
              {location.addressLines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>

            {safeMapUrl && (
              <a
                href={safeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-6 py-2 border border-[#5c1426]/45 text-[#5c1426] hover:bg-[#5c1426] hover:text-[#faf7f1] transition-colors font-display text-xs uppercase tracking-[0.22em] whitespace-nowrap"
              >
                <span>{location.mapLinkLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </DeckledCard>
        </motion.div>
      </div>

      <SilkDivider flip />
    </section>
  );
};
