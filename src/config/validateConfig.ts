import type { BrandConfig } from './brand.config';
import type { InvitationConfig } from './invitation.config';

export interface ConfigValidationResult {
  isValid: boolean;
  warnings: string[];
  safeMapUrl: string | null;
  safeSocialUrls: {
    tiktok: string | null;
    instagram: string | null;
    facebook: string | null;
  };
  isEventDateValid: boolean;
  isTimezoneValid: boolean;
}

const APPROVED_PALETTE = new Set([
  '#2a060d',
  '#5c1426',
  '#f4efe6',
  '#faf7f1',
  '#c9a87c',
  '#a9a39b',
]);

export function sanitizeHttpUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function isValidTimezone(tz: string | undefined): boolean {
  if (!tz || !tz.trim()) return false;
  try {
    Intl.DateTimeFormat(undefined, { timeZone: tz.trim() });
    return true;
  } catch {
    return false;
  }
}

export function isValidIsoDateTime(iso: string | undefined): boolean {
  if (!iso || !iso.trim()) return false;
  const timestamp = Date.parse(iso.trim());
  return !Number.isNaN(timestamp);
}

/**
 * Validates client & brand configurations at startup without throwing or
 * breaking rendering when a field is customized or accidentally left incomplete.
 */
export function validateTemplateConfigs(
  invitation: InvitationConfig,
  brand: BrandConfig,
): ConfigValidationResult {
  const warnings: string[] = [];

  if (!invitation.couple.partnerOne.trim() || !invitation.couple.partnerTwo.trim()) {
    warnings.push('Missing couple partner names in invitation.config.ts.');
  }

  if (!invitation.couple.monogram.trim()) {
    warnings.push('Missing couple monogram in invitation.config.ts.');
  }

  const dateOk = isValidIsoDateTime(invitation.event.isoDateTime);
  if (!dateOk) {
    warnings.push(`Invalid event.isoDateTime: "${invitation.event.isoDateTime}".`);
  }

  const tzOk = isValidTimezone(invitation.event.timezone);
  if (!tzOk) {
    warnings.push(`Invalid event.timezone: "${invitation.event.timezone}".`);
  }

  if (!invitation.location.venueName.trim()) {
    warnings.push('Missing location.venueName in invitation.config.ts.');
  }

  const safeMapUrl = sanitizeHttpUrl(invitation.location.mapUrl);
  if (invitation.location.mapUrl.trim() && !safeMapUrl) {
    warnings.push(`Invalid location.mapUrl: "${invitation.location.mapUrl}".`);
  }

  const imageEntries: Array<[string, string | undefined]> = [
    ['images.photoStrip[0]', invitation.images.photoStrip?.[0]],
    ['images.photoStrip[1]', invitation.images.photoStrip?.[1]],
    ['images.photoStrip[2]', invitation.images.photoStrip?.[2]],
    ['images.laceOval', invitation.images.laceOval],
    ['images.vinylLabel', invitation.images.vinylLabel],
    ['images.venue', invitation.images.venue],
  ];

  for (const [slot, val] of imageEntries) {
    if (!val || !val.trim()) {
      warnings.push(`Missing image path for ${slot}; fallback placeholder will render.`);
    }
  }

  for (const swatch of invitation.dressCode.swatches) {
    if (!APPROVED_PALETTE.has(swatch.hex.toLowerCase())) {
      warnings.push(
        `Dress code swatch "${swatch.label}" (${swatch.hex}) is outside the locked MVITE burgundy/ivory/gold/pewter palette.`,
      );
    }
  }

  const safeSocialUrls = {
    tiktok: sanitizeHttpUrl(brand.socialLinks.tiktok),
    instagram: sanitizeHttpUrl(brand.socialLinks.instagram),
    facebook: sanitizeHttpUrl(brand.socialLinks.facebook),
  };

  if (!brand.brandName.trim()) {
    warnings.push('Missing brandName in brand.config.ts.');
  }

  if (warnings.length > 0 && typeof console !== 'undefined') {
    console.warn('[MVITE Template Validation]', warnings);
  }

  return {
    isValid: warnings.length === 0,
    warnings,
    safeMapUrl,
    safeSocialUrls,
    isEventDateValid: dateOk,
    isTimezoneValid: tzOk,
  };
}
