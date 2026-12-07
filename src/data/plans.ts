export interface PricingPlan {
  id: 'free' | 'annual';
  eyebrow: string;
  priceDisplay: string;
  periodLabel?: string;
  features: string[];
  homeFeatures: string[];
  ctaLabel: string;
  highlighted: boolean;
  isPlaceholderPrice: boolean;
}

export interface PricingComparisonRow {
  feature: string;
  free: boolean;
  annual: boolean;
}

export const PLANS: PricingPlan[] = [
  {
    id: 'free',
    eyebrow: 'FREE',
    priceDisplay: '₹0',
    features: [
      'Free lessons in every module',
      'Community access',
      'Progress tracking',
    ],
    homeFeatures: ['Free lessons in every module', 'Community access'],
    ctaLabel: 'Start free',
    highlighted: false,
    isPlaceholderPrice: true,
  },
  {
    id: 'annual',
    eyebrow: 'ANNUAL . BEST VALUE',
    priceDisplay: '₹3,499',
    periodLabel: 'per year',
    features: ['Every lesson and project', 'New roadmaps as they launch'],
    homeFeatures: ['Every lesson and project'],
    ctaLabel: 'Get annual access',
    highlighted: true,
    isPlaceholderPrice: true,
  },
];

export const PRICING_COMPARISON: PricingComparisonRow[] = [
  { feature: 'Free lessons', free: true, annual: true },
  { feature: 'All lessons', free: false, annual: true },
  { feature: 'Projects', free: false, annual: true },
  { feature: 'Community', free: true, annual: true },
];
