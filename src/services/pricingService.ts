import {
  PLANS,
  PRICING_COMPARISON,
  type PricingComparisonRow,
  type PricingPlan,
} from '../data/plans';

// TODO(backend): Replace mock promises with GET /api/pricing
export const pricingService = {
  async getPlans(): Promise<PricingPlan[]> {
    return Promise.resolve(PLANS);
  },

  async getComparisonRows(): Promise<PricingComparisonRow[]> {
    return Promise.resolve(PRICING_COMPARISON);
  },
};
