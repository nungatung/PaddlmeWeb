/**
 * Single source of truth for site-wide values.
 * Canonical URLs, OG images and schema all derive from here so they cannot drift.
 */
export const SITE = {
  name: 'Paddlme',
  url: 'https://www.paddlme.com',
  tagline: "NZ's peer-to-peer water sports gear marketplace",
  description:
    'Hire kayaks, SUPs and jet skis from locals near you, or list your gear free. Launching Hibiscus Coast 2027.',
  locale: 'en_NZ',
  lang: 'en-NZ',
  themeColor: '#081F2D',
  defaultOgImage: '/og-image.jpg',
  geo: {
    region: 'NZ-AUK',
    placename: 'Hibiscus Coast, Auckland, New Zealand',
  },
  address: {
    locality: 'Auckland',
    region: 'Auckland',
    country: 'New Zealand',
    countryCode: 'NZ',
  },
  social: {
    instagram: 'https://instagram.com/paddlme.app',
    facebook: 'https://www.facebook.com/share/1C4RkePvdx/',
  },
} as const;

/** Absolute URL helper. Crawlers and social scrapers need absolute, not relative. */
export const absolute = (path: string) => new URL(path, SITE.url).href;

/** Nav links, shared by the header and footer. */
export const NAV = [
  { href: '/#how', label: 'How it works' },
  { href: '/#screens', label: 'The app' },
  { href: '/#who', label: 'For owners' },
  { href: '/#faq', label: 'FAQ' },
] as const;
