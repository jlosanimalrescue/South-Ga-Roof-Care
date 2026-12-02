/**
 * Calculator pricing configuration.
 *
 * IMPORTANT: Company default pricing has NOT been provided yet. All defaults
 * below are intentionally null so the calculator asks customers to enter
 * their own estimates instead of displaying invented company rates.
 *
 * When verified pricing is available, set the per-square-foot defaults here
 * and the calculator will pre-fill them automatically.
 */
export interface PricingConfig {
  /** Default replacement cost per square foot (USD). null = no default shown. */
  replacementPerSqFt: number | null;
  /** Default rejuvenation cost per square foot (USD). null = no default shown. */
  rejuvenationPerSqFt: number | null;
  /** Suggested starting roof size placeholder for the calculator input. */
  typicalRoofSqFt: number;
}

export const pricing: PricingConfig = {
  replacementPerSqFt: null,
  rejuvenationPerSqFt: null,
  typicalRoofSqFt: 2000,
};

export const calculatorDisclaimer =
  'Results are illustrative estimates based on the numbers you enter — not a quote from South Georgia Roof Care. Actual pricing depends on your roof\u2019s size, condition, pitch, and materials. Request a free assessment for an accurate recommendation.';
