import type { EventPackage, DogProfile, StyleRecommendation } from '@/types';

export const PACKAGES: EventPackage[] = [
  {
    id: 'classic',
    name: 'Classic Bow',
    price: 595,
    features: [
      'Custom-fitted tuxedo or gown',
      'Professional handler (4 hrs)',
      'Pre-event grooming session',
      'Ceremony escort & staging',
      'Post-ceremony care & transport coordination',
    ],
  },
  {
    id: 'premiere',
    name: 'Premiere Paw',
    price: 1195,
    highlight: true,
    features: [
      'Everything in Classic Bow',
      'Professional photo shoot (1 hr)',
      'Custom monogrammed accessories',
      'Dedicated handler all day (8 hrs)',
      'Premium grooming & blow-dry styling',
      'Refrigerated treat box & water station',
    ],
  },
  {
    id: 'royal',
    name: 'Royal Fetch',
    price: 2495,
    features: [
      'Everything in Premiere Paw',
      'Two handlers (full event day)',
      'Video highlight reel (60 sec)',
      'Bespoke outfit — 3 design consultations',
      'Anxiety & behavioral assessment',
      'Doggy after-party coordination',
    ],
  },
];

export const SAMPLE_DOG_PROFILES: DogProfile[] = [
  {
    id: '1',
    name: 'Winston',
    breed: 'Golden Retriever',
    weight: '68 lbs',
    temperament: 'Friendly, gentle, easily excited',
    photoUrl: '',
  },
  {
    id: '2',
    name: 'Duchess',
    breed: 'French Bulldog',
    weight: '28 lbs',
    temperament: 'Calm, social, loves attention',
    photoUrl: '',
  },
];

export const STYLE_TEMPLATES: Record<string, StyleRecommendation> = {
  large_tuxedo: {
    style: 'Black Tie Tuxedo',
    fabric: 'Italian wool blend',
    color: 'Midnight black with ivory lapels',
    accessories: ['Satin bow tie', 'Pocket square', 'Engraved collar tag'],
    notes:
      'Perfect for larger breeds. Structured jacket with breathable lining ensures comfort during long ceremonies.',
    imageEmoji: '🐕',
  },
  small_suit: {
    style: 'Slim-Fit Ceremony Suit',
    fabric: 'Lightweight cotton-linen',
    color: 'Champagne with blush accents',
    accessories: ['Floral collar wreath', 'Satin ribbon leash', 'Pearl buttons'],
    notes:
      'Tailored for small to medium breeds. The open chest design keeps your pup cool and comfortable.',
    imageEmoji: '🐩',
  },
  floral_dress: {
    style: 'Garden Party Gown',
    fabric: 'Silk charmeuse',
    color: 'Blush pink with ivory floral embroidery',
    accessories: [
      'Tulle overlay skirt',
      'Crystal-studded collar',
      'Floral headpiece',
    ],
    notes:
      'An elegant gown for female pups. Lightweight and flowy, ideal for outdoor ceremonies.',
    imageEmoji: '🎀',
  },
  classic_bow: {
    style: 'Classic Bow Tie & Vest',
    fabric: 'Wool herringbone',
    color: 'Navy blue with gold trim',
    accessories: [
      'Matching bow tie',
      'Formal vest',
      'Brass-clasp collar',
    ],
    notes:
      'Timeless and easy to fit. Great for all breeds, especially those who prefer minimal coverage.',
    imageEmoji: '🎩',
  },
};

type BreedSize = 'small' | 'medium' | 'large';

function getBreedSize(breed: string): BreedSize {
  const small = ['chihuahua', 'pomeranian', 'maltese', 'yorkshire', 'shih tzu', 'french bulldog', 'pug', 'dachshund'];
  const large = ['golden retriever', 'labrador', 'german shepherd', 'husky', 'great dane', 'bernese', 'rottweiler', 'doberman'];
  const lower = breed.toLowerCase();
  if (small.some((s) => lower.includes(s))) return 'small';
  if (large.some((s) => lower.includes(s))) return 'large';
  return 'medium';
}

export function generateStyleRecommendation(
  dogName: string,
  breed: string,
  weddingTheme: string
): StyleRecommendation {
  const size = getBreedSize(breed);
  const theme = weddingTheme.toLowerCase();

  if (theme.includes('garden') || theme.includes('floral') || theme.includes('outdoor')) {
    const rec = { ...STYLE_TEMPLATES.floral_dress };
    rec.notes = `For ${dogName}: ` + rec.notes;
    return rec;
  }
  if (theme.includes('classic') || theme.includes('black tie') || theme.includes('formal')) {
    if (size === 'large') {
      const rec = { ...STYLE_TEMPLATES.large_tuxedo };
      rec.notes = `For ${dogName}: ` + rec.notes;
      return rec;
    }
    const rec = { ...STYLE_TEMPLATES.classic_bow };
    rec.notes = `For ${dogName}: ` + rec.notes;
    return rec;
  }
  if (size === 'small') {
    const rec = { ...STYLE_TEMPLATES.small_suit };
    rec.notes = `For ${dogName}: ` + rec.notes;
    return rec;
  }
  const rec = { ...STYLE_TEMPLATES.large_tuxedo };
  rec.notes = `For ${dogName}: ` + rec.notes;
  return rec;
}

export const TESTIMONIALS = [
  {
    quote:
      "Our golden retriever walked down the aisle perfectly. The handler was incredible — she managed Winston better than we could have dreamed. Zero stress, pure joy.",
    author: 'Sarah & James T.',
    event: 'Estate Wedding, Napa Valley',
    rating: 5,
  },
  {
    quote:
      "I've planned 200+ weddings and Bark & Bow is the only vendor I trust for dogs. The tuxedo fitting, the grooming, the day-of handling — it's genuinely turnkey.",
    author: 'Michelle R.',
    event: 'Senior Wedding Planner, NYC',
    rating: 5,
  },
  {
    quote:
      "Duchess wore the most exquisite little gown. The photo shoot images are the ones we look at every day. Worth every dollar of the Premiere package.",
    author: 'Emily & Connor B.',
    event: 'Garden Wedding, Charleston',
    rating: 5,
  },
];
