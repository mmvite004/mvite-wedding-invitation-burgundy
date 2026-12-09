export interface BrandSocialLinks {
  tiktok: string;
  instagram: string;
  facebook: string;
}

export interface BrandConfig {
  brandName: string;
  brandTagline: string;
  creditLine: string;
  socialLinks: BrandSocialLinks;
}

/**
 * MVITE Permanent Brand Configuration
 * -----------------------------------
 * Update MVITE's official social URLs and studio credit once here.
 * This file stays constant across all client invitations.
 */
export const brandConfig: BrandConfig = {
  brandName: 'MVITE',
  brandTagline: 'Bespoke Digital Stationery',
  creditLine: 'Crafted by MVITE Studio',
  socialLinks: {
    tiktok: 'https://www.tiktok.com/@mvite.studio',
    instagram: 'https://www.instagram.com/mvite.studio',
    facebook: 'https://www.facebook.com/mvite.studio',
  },
};
