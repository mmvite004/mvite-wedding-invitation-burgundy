import React from 'react';
import { motion } from 'motion/react';
import {
  CakeSlice,
  Heart,
  Music,
  Sparkles,
  Utensils,
  Wine,
} from 'lucide-react';
import { DeckledCard } from '../components/DeckledCard';
import type {
  InvitationConfig,
  ScheduleIconType,
} from '../config/invitation.config';

interface ScheduleSectionProps {
  config: InvitationConfig;
}

const ICON_MAP: Record<ScheduleIconType, React.FC<{ className?: string }>> = {
  ceremony: Heart,
  champagne: Wine,
  dinner: Utensils,
  toast: Sparkles,
  cake: CakeSlice,
  dance: Music,
};

/**
 * Section 5 — Schedule
 * Burgundy invitation card bordered with an elegant ivory hairline frame and
 * staggered timeline entrance animations driven from client configuration.
 */
export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ config }) => {
  if (!config.sections.showSchedule || config.schedule.items.length === 0) {
    return null;
  }

  const { schedule } = config;

  return (
    <section
      id="schedule"
      aria-label="Wedding Day Schedule"
      className="relative w-full py-14 sm:py-20 px-4 sm:px-6 mvite-velvet-surface"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-md mx-auto"
      >
        <DeckledCard
          variant="burgundy"
          className="px-6 py-12 sm:px-10 sm:py-14"
        >
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-[0.26em] text-[#f4efe6] font-normal">
              {schedule.heading}
            </h2>
            <div className="w-12 h-px bg-[#c9a87c]/65 mx-auto mt-3" />
          </div>

          <div className="relative">
            {/* Centered vertical timeline spine */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 bg-[#c9a87c]/45"
            />

            <ul className="space-y-8">
              {schedule.items.map((item, idx) => {
                const IconComponent = ICON_MAP[item.icon] ?? Heart;
                const isEven = idx % 2 === 0;

                return (
                  <motion.li
                    key={item.id || `${item.time}-${idx}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-4"
                  >
                    {/* Left column */}
                    <div
                      className={`text-right ${
                        isEven ? 'pr-2' : 'flex justify-end pr-2'
                      }`}
                    >
                      {isEven ? (
                        <div>
                          <p className="font-display text-xs tracking-[0.16em] text-[#c9a87c] tabular-nums">
                            {item.time}
                          </p>
                          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.16em] text-[#f4efe6] mt-0.5 leading-snug">
                            {item.title}
                          </p>
                        </div>
                      ) : (
                        <IconComponent
                          className="w-5 h-5 text-[#f4efe6]/85 stroke-[1.35]"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {/* Center timeline node */}
                    <span
                      aria-hidden="true"
                      className="relative z-10 w-2.5 h-2.5 rounded-full bg-[#c9a87c] ring-4 ring-[#5c1426]"
                    />

                    {/* Right column */}
                    <div
                      className={`text-left ${
                        !isEven ? 'pl-2' : 'flex justify-start pl-2'
                      }`}
                    >
                      {!isEven ? (
                        <div>
                          <p className="font-display text-xs tracking-[0.16em] text-[#c9a87c] tabular-nums">
                            {item.time}
                          </p>
                          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.16em] text-[#f4efe6] mt-0.5 leading-snug">
                            {item.title}
                          </p>
                        </div>
                      ) : (
                        <IconComponent
                          className="w-5 h-5 text-[#f4efe6]/85 stroke-[1.35]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </DeckledCard>
      </motion.div>
    </section>
  );
};
