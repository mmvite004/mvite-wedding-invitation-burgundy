import React from 'react';
import { motion } from 'motion/react';
import satinFabric from '../assets/template/satin-fabric.jpg';
import { WaxSeal } from '../components/WaxSeal';
import type { BrandConfig } from '../config/brand.config';
import type { InvitationConfig } from '../config/invitation.config';
import type { ConfigValidationResult } from '../config/validateConfig';

interface ClosingSectionProps {
  invitation: InvitationConfig;
  brand: BrandConfig;
  validation: ConfigValidationResult;
}

const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

/**
 * Section 7 — Closing & Footer
 * Luminous warm-white closing composition with "With love", botanical
 * burgundy wax seal, optional contact line, couple names, and date—anchored
 * by a rich burgundy silk MVITE footer.
 */
export const ClosingSection: React.FC<ClosingSectionProps> = ({
  invitation,
  brand,
  validation,
}) => {
  const { couple, event, closing } = invitation;
  const coupleDisplay = `${couple.partnerOne} ${couple.conjunction} ${couple.partnerTwo}`;

  const socialItems = [
    {
      name: 'TikTok',
      url: validation.safeSocialUrls.tiktok,
      Icon: TikTokIcon,
    },
    {
      name: 'Instagram',
      url: validation.safeSocialUrls.instagram,
      Icon: InstagramIcon,
    },
    {
      name: 'Facebook',
      url: validation.safeSocialUrls.facebook,
      Icon: FacebookIcon,
    },
  ];

  return (
    <footer
      id="closing"
      aria-label="Closing & MVITE Footer"
      className="relative w-full"
    >
      {/* Warm-white Cotton Closing Card Canvas */}
      <div className="bg-[#faf7f1] text-[#2a060d] py-16 sm:py-20 px-5 text-center border-t border-[#c9a87c]/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md mx-auto flex flex-col items-center"
        >
          <p className="font-script text-4xl sm:text-5xl text-[#5c1426] mb-6 leading-none">
            {closing.heading}
          </p>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <WaxSeal
              variant="botanical"
              size="lg"
              tone="burgundy"
            />
          </motion.div>

          {(closing.contactPrompt || closing.contactValue) && (
            <div className="max-w-xs mx-auto mb-8 space-y-2">
              {closing.contactPrompt && (
                <p className="font-display text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#2a060d]/75 leading-relaxed">
                  {closing.contactPrompt}
                </p>
              )}
              {closing.contactValue && (
                <p className="font-display text-xs sm:text-sm uppercase tracking-[0.18em] text-[#5c1426] font-medium break-all">
                  {closing.contactValue}
                </p>
              )}
            </div>
          )}

          <div className="w-12 h-px bg-[#c9a87c]/75 mb-6" />

          <h2
            className="font-script text-[#2a060d] leading-[1.08] mb-2"
            style={{
              fontSize: 'clamp(2.1rem, 6.8vw, 3rem)',
              textWrap: 'balance',
            }}
          >
            {coupleDisplay}
          </h2>

          <p className="font-display text-xs uppercase tracking-[0.26em] text-[#5c1426]/85">
            {event.dayAndDateLabel} · {event.shortDate}
          </p>
        </motion.div>
      </div>

      {/* Rich Burgundy Silk Footer */}
      <div
        className="relative overflow-hidden py-10 px-5 text-center border-t border-[#c9a87c]/30"
        style={{ backgroundColor: '#2a060d' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center mvite-silk-shimmer"
          style={{
            backgroundImage: `url(${satinFabric})`,
            filter: 'saturate(0.82) hue-rotate(-10deg) brightness(0.36) contrast(1.2)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(42, 6, 13, 0.86) 0%, rgba(92, 20, 38, 0.42) 50%, rgba(42, 6, 13, 0.94) 100%)',
          }}
        />

        <div className="relative z-10 max-w-md mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-5">
            {socialItems.map(({ name, url, Icon }) =>
              url ? (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${brand.brandName} on ${name}`}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#c9a87c] hover:text-[#faf7f1] transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ) : null,
            )}
          </div>

          <div className="space-y-1">
            <p className="font-display text-sm uppercase tracking-[0.32em] text-[#f4efe6]">
              {brand.brandName}
            </p>
            <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#c9a87c]/85">
              {brand.creditLine}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
