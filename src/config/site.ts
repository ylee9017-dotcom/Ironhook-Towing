/**
 * SINGLE SOURCE OF TRUTH FOR BUSINESS DETAILS
 * Sample company profile for Ironhook Towing (Columbus, OH metro).
 * Swap these values with your own live business details whenever deploying.
 */
export const SITE = {
  businessName: 'Ironhook Towing',
  shortWordmark: 'Ironhook Towing',
  phoneDisplay: '(614) 555-0194',
  phoneHref: 'tel:+16145550194',
  mainCityState: 'Columbus, OH',
  city1: 'Columbus',
  city2: 'Dublin',
  city3: 'Westerville',
  city4: 'Grove City',
  addressOrModel: '1840 Harmon Ave, Suite B, Columbus, OH 43223',
  yearsInBusiness: '14',
  licensedAndInsured: 'Yes',
  averageResponseTime: '25 minutes',
  licenseNumber: 'USDOT #3849201 · PUCO #441892-T',
  email: 'dispatch@ironhooktowing.com',
  hours: '24/7 — Open 24 Hours, 365 Days',
  paymentMethods: 'Cash, Visa, Mastercard, Amex, Discover, Debit, Apple Pay & Fleet Checks',
  domain: 'https://ironhooktowing.com',
  googleMapsPlaceholder: 'https://maps.google.com/?q=1840+Harmon+Ave+Columbus+OH+43223',
  googleReviewLink: '/reviews/',
  socialLinks: {
    googleBusiness: 'https://ironhooktowing.com/reviews/',
    facebook: 'https://facebook.com/ironhooktowing',
    instagram: 'https://instagram.com/ironhooktowing',
  },
  geo: {
    latitude: '39.9612',
    longitude: '-82.9988',
  },
  lastUpdated: '2026-12-18',
  reviewerLine: 'Marcus Delgado, Operations Lead',
} as const;

export const IMAGES = {
  emergency: {
    src: '/src/assets/images/hero_emergency_tow_1797620592208.jpg',
    width: 1408,
    height: 768,
    alt: 'Black flatbed tow truck parked on a rain-slicked highway shoulder with glowing safety-yellow LED beacon lights at night',
  },
  flatbed: {
    src: '/src/assets/images/hero_flatbed_luxury_1797620591270.jpg',
    width: 1408,
    height: 768,
    alt: 'Tow operators securing a dark sedan onto a tilted aluminum rollback flatbed deck using safety-yellow wheel straps',
  },
  heavyDuty: {
    src: '/src/assets/images/hero_heavy_duty_1797620592712.jpg',
    width: 1408,
    height: 768,
    alt: 'Heavy-duty safety-yellow and black rotator wrecker positioning boom rigging beside a commercial semi-truck tractor at dusk',
  },
  roadside: {
    src: '/src/assets/images/hero_roadside_night_1797620592735.jpg',
    width: 1408,
    height: 768,
    alt: 'Roadside technician in high-visibility yellow reflective jacket connecting heavy-duty jumper cables under an open vehicle hood',
  },
  motorcycle: {
    src: '/src/assets/images/hero_motorcycle_tow_1797620592986.jpg',
    width: 1184,
    height: 864,
    alt: 'Cruiser motorcycle braced upright in a steel front wheel chock on a black flatbed deck with yellow soft-loop tie-down straps',
  },
  winch: {
    src: '/src/assets/images/hero_accident_winch_1797620595210.jpg',
    width: 1184,
    height: 864,
    alt: 'Braided steel winch cable and safety-yellow forged recovery hook tensioned between a black wrecker and a roadside SUV',
  },
} as const;

export type ImageKey = keyof typeof IMAGES;

export const PRIMARY_NAV = [
  { label: 'Services', slug: '/services/' },
  { label: 'Roadside', slug: '/roadside-assistance/' },
  { label: 'Areas', slug: '/service-areas/' },
  { label: 'Prices', slug: '/towing-prices/' },
  { label: 'FAQ', slug: '/faq/' },
] as const;

export const FOOTER_COLUMNS = {
  towing: [
    { label: 'All Towing Services', slug: '/services/' },
    { label: 'Emergency Towing', slug: '/emergency-towing/' },
    { label: 'Flatbed Towing', slug: '/flatbed-towing/' },
    { label: 'Heavy-Duty Towing', slug: '/heavy-duty-towing/' },
    { label: 'Long-Distance Towing', slug: '/long-distance-towing/' },
    { label: 'Motorcycle Towing', slug: '/motorcycle-towing/' },
    { label: 'Accident Recovery & Winching', slug: '/accident-recovery-winching/' },
    { label: 'Fleet & Commercial Accounts', slug: '/fleet-commercial-towing/' },
  ],
  roadside: [
    { label: 'Roadside Assistance Hub', slug: '/roadside-assistance/' },
    { label: 'Jump Start & Battery Service', slug: '/jump-start-battery-service/' },
    { label: 'Flat Tire Change', slug: '/flat-tire-change/' },
    { label: 'Lockout Service', slug: '/lockout-service/' },
    { label: 'Fuel Delivery', slug: '/fuel-delivery/' },
  ],
  areas: [
    { label: 'Service Areas Hub', slug: '/service-areas/' },
    { label: `Towing ${SITE.city1}`, slug: '/towing-city-1/' },
    { label: `Towing ${SITE.city2}`, slug: '/towing-city-2/' },
    { label: `Towing ${SITE.city3}`, slug: '/towing-city-3/' },
  ],
  company: [
    { label: 'About Us', slug: '/about/' },
    { label: 'Towing Prices Guide', slug: '/towing-prices/' },
    { label: 'How It Works', slug: '/how-it-works/' },
    { label: 'FAQ', slug: '/faq/' },
    { label: 'Reviews & Case Studies', slug: '/reviews/' },
    { label: 'Roadside Safety Blog', slug: '/blog/' },
    { label: 'Contact / Request a Tow', slug: '/contact/' },
  ],
} as const;
