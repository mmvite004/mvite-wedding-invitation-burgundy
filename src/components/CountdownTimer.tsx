import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  isoDateTime: string;
  timezone: string;
  labels: {
    days: string;
    hours: string;
    minutes: string;
  };
  completedMessage: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  isComplete: boolean;
  isInvalid: boolean;
}

/**
 * Resolves a wall-clock ISO datetime ("2027-10-20T16:30:00") in the configured
 * IANA timezone so guests worldwide count down to the exact local ceremony hour.
 */
function parseTargetTimestamp(isoDateTime: string, timezone: string): number | null {
  const clean = isoDateTime.trim();
  if (!clean) return null;

  if (/[zZ]$|[+-]\d{2}:\d{2}$/.test(clean)) {
    const parsed = Date.parse(clean);
    return Number.isNaN(parsed) ? null : parsed;
  }

  const match = clean.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/,
  );
  if (!match) {
    const fallback = Date.parse(clean);
    return Number.isNaN(fallback) ? null : fallback;
  }

  const [, y, m, d, hh, mm, ss = '00'] = match;
  const wallAsUtc = Date.UTC(
    Number(y),
    Number(m) - 1,
    Number(d),
    Number(hh),
    Number(mm),
    Number(ss),
  );

  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date(wallAsUtc));
    const lookup = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const tzWallAsUtc = Date.UTC(
      Number(lookup.year),
      Number(lookup.month) - 1,
      Number(lookup.day),
      Number(lookup.hour === '24' ? '0' : lookup.hour),
      Number(lookup.minute),
      Number(lookup.second),
    );
    const offset = tzWallAsUtc - wallAsUtc;
    return wallAsUtc - offset;
  } catch {
    return wallAsUtc;
  }
}

function computeTimeRemaining(
  isoDateTime: string,
  timezone: string,
): TimeRemaining {
  const targetMs = parseTargetTimestamp(isoDateTime, timezone);
  if (targetMs === null) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      isComplete: false,
      isInvalid: true,
    };
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      isComplete: true,
      isInvalid: false,
    };
  }

  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  return {
    days,
    hours,
    minutes,
    isComplete: false,
    isInvalid: false,
  };
}

function padTwo(val: number): string {
  return String(val).padStart(2, '0');
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  isoDateTime,
  timezone,
  labels,
  completedMessage,
}) => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeTimeRemaining(isoDateTime, timezone),
  );

  useEffect(() => {
    setRemaining(computeTimeRemaining(isoDateTime, timezone));
    const timer = window.setInterval(() => {
      setRemaining(computeTimeRemaining(isoDateTime, timezone));
    }, 15000);

    return () => window.clearInterval(timer);
  }, [isoDateTime, timezone]);

  if (remaining.isComplete) {
    return (
      <p className="font-script text-4xl sm:text-5xl text-[#f4efe6] tracking-wide py-4">
        {completedMessage}
      </p>
    );
  }

  const units = [
    { value: padTwo(remaining.days), label: labels.days },
    { value: padTwo(remaining.hours), label: labels.hours },
    { value: padTwo(remaining.minutes), label: labels.minutes },
  ];

  return (
    <div
      className="flex items-start justify-center gap-4 sm:gap-8 tabular-nums"
      aria-live="off"
    >
      {units.map((unit, idx) => (
        <React.Fragment key={unit.label}>
          <div className="flex flex-col items-center min-w-[64px] sm:min-w-[84px]">
            <span className="font-display text-4xl sm:text-5xl md:text-[3.75rem] font-normal tracking-tight text-[#f4efe6] leading-none">
              {unit.value}
            </span>
            <span className="mt-2.5 font-display text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#c9a87c]">
              {unit.label}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span
              aria-hidden="true"
              className="font-display text-3xl sm:text-4xl text-[#c9a87c]/65 leading-none pt-1 select-none"
            >
              :
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
