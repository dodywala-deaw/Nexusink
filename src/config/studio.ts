/**
 * Central studio configuration.
 * Update your real WhatsApp number, Instagram username, Facebook page handle,
 * and studio street address here before publishing to GitHub & Cloudflare Pages.
 */
export const STUDIO_CONFIG = {
  brandName: 'Nexus Ink',
  locationShort: 'Seminyak, Bali',
  addressLine: 'Seminyak, Bali',
  hoursDisplay: '10:00 – 21:00 WITA',
  whatsappNumber: '6281234567890', // International format without '+' or spaces
  whatsappDisplay: '+62 812 3456 7890',
  instagramHandle: 'nexusinkbali',
  facebookPage: 'nexusinkbali',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Seminyak+Bali',
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Nexus+Ink+Seminyak+Bali',
  email: 'hello@nexusinkbali.com',
  ratingValue: '4.9',
  reviewCount: 418,
  developerName: 'DEAW',
  developerUrl: 'https://deawdigital.com',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildInstagramDmUrl(): string {
  return `https://ig.me/m/${STUDIO_CONFIG.instagramHandle}`;
}

export function buildInstagramProfileUrl(): string {
  return `https://instagram.com/${STUDIO_CONFIG.instagramHandle}`;
}

export function buildFacebookDmUrl(): string {
  return `https://m.me/${STUDIO_CONFIG.facebookPage}`;
}

export function buildFacebookProfileUrl(): string {
  return `https://facebook.com/${STUDIO_CONFIG.facebookPage}`;
}
