import { GroomingStyle, Review, FAQ, PricingTier } from '@/types';

export const GROOMING_STYLES: GroomingStyle[] = [
  {
    id: 'bath-brush',
    name: 'Bath & Brush',
    emoji: '🛁',
    description: 'Full bath, blow dry, and brush out for a fresh, fluffy finish.',
    price: 45,
    suitableFor: ['all'],
    duration: 60,
  },
  {
    id: 'full-groom',
    name: 'Full Groom',
    emoji: '✂️',
    description: 'Bath, haircut, nail trim, ear cleaning, and more.',
    price: 75,
    suitableFor: ['medium', 'large'],
    duration: 120,
  },
  {
    id: 'puppy-first',
    name: 'Puppy First Groom',
    emoji: '🐶',
    description: 'Gentle intro grooming for puppies under 6 months.',
    price: 40,
    suitableFor: ['small'],
    duration: 45,
  },
  {
    id: 'de-shed',
    name: 'De-Shedding Treatment',
    emoji: '🌀',
    description: 'Reduce shedding up to 80% with our deep treatment.',
    price: 65,
    suitableFor: ['double', 'large'],
    duration: 90,
  },
  {
    id: 'spa',
    name: 'Spa Package',
    emoji: '💆',
    description: 'Premium bath, massage, teeth brushing, and paw balm.',
    price: 95,
    suitableFor: ['all'],
    duration: 150,
  },
  {
    id: 'nail-trim',
    name: 'Nail Trim',
    emoji: '💅',
    description: 'Quick and stress-free nail trimming.',
    price: 18,
    suitableFor: ['all'],
    duration: 20,
  },
  {
    id: 'teeth',
    name: 'Teeth Brushing',
    emoji: '🦷',
    description: 'Freshen breath and support dental health.',
    price: 15,
    suitableFor: ['all'],
    duration: 15,
  },
  {
    id: 'ear-clean',
    name: 'Ear Cleaning',
    emoji: '👂',
    description: 'Gentle ear flush and cleaning to prevent infections.',
    price: 20,
    suitableFor: ['all'],
    duration: 20,
  },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    petName: 'Luna',
    rating: 5,
    text: 'Luna came home looking absolutely gorgeous! The team was so gentle and she seemed relaxed the entire time.',
    service: 'Full Groom',
    date: '2024-12-01',
  },
  {
    id: '2',
    author: 'James K.',
    petName: 'Biscuit',
    rating: 5,
    text: 'Best grooming experience we\'ve had. Biscuit\'s coat has never looked better!',
    service: 'De-Shedding Treatment',
    date: '2024-11-20',
  },
  {
    id: '3',
    author: 'Priya L.',
    petName: 'Mochi',
    rating: 5,
    text: 'The spa package is worth every penny. Mochi was pampered from head to tail.',
    service: 'Spa Package',
    date: '2024-11-15',
  },
  {
    id: '4',
    author: 'Tom R.',
    petName: 'Rex',
    rating: 4,
    text: 'Great service, on time and professional. Rex didn\'t even fuss!',
    service: 'Bath & Brush',
    date: '2024-10-30',
  },
  {
    id: '5',
    author: 'Anna B.',
    petName: 'Daisy',
    rating: 5,
    text: 'Daisy\'s first groom went perfectly. The stylists were so patient with her.',
    service: 'Puppy First Groom',
    date: '2024-10-18',
  },
  {
    id: '6',
    author: 'Carlos F.',
    petName: 'Bruno',
    rating: 5,
    text: 'Outstanding! Bruno looked like a show dog after his full groom.',
    service: 'Full Groom',
    date: '2024-09-22',
  },
];

export const FAQS: FAQ[] = [
  {
    question: 'How long does a grooming session take?',
    answer: 'Sessions range from 20 minutes for a nail trim to 2.5 hours for a full spa package, depending on breed and coat condition.',
  },
  {
    question: 'Do you handle anxious or nervous pets?',
    answer: 'Absolutely! Our groomers are trained in fear-free techniques and take extra time with anxious pets to ensure they feel safe.',
  },
  {
    question: 'What products do you use?',
    answer: 'We use only pet-safe, hypoallergenic shampoos and conditioners. We can accommodate pets with specific sensitivities — just let us know.',
  },
  {
    question: 'How often should I groom my pet?',
    answer: 'It depends on the breed and coat type. Short-haired dogs may only need grooming every 2–3 months, while long-haired breeds benefit from monthly visits.',
  },
  {
    question: 'Do I need an appointment?',
    answer: 'Yes, appointments are recommended to ensure availability. Walk-ins are welcome when space permits.',
  },
  {
    question: 'What if my pet has a medical condition?',
    answer: 'Please inform us of any medical conditions or medications before your appointment so we can tailor the session appropriately.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Basic',
    price: 45,
    description: 'Perfect for regular maintenance.',
    features: [
      'Bath & blow dry',
      'Brush out',
      'Nail trim',
      'Ear check',
    ],
  },
  {
    name: 'Standard',
    price: 75,
    description: 'Full grooming for a salon-fresh look.',
    features: [
      'Everything in Basic',
      'Full haircut & styling',
      'Ear cleaning',
      'Bandana or bow',
    ],
    highlighted: true,
  },
  {
    name: 'Premium Spa',
    price: 95,
    description: 'The ultimate pampering experience.',
    features: [
      'Everything in Standard',
      'Deep conditioning treatment',
      'Teeth brushing',
      'Paw balm massage',
      'Cologne finish',
    ],
  },
];
