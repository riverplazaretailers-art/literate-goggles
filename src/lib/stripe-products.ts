/**
 * Stripe product mappings — real Stripe Price IDs and payment links for
 * products that are live and sellable. Keyed by the mock product ID used
 * throughout the DropAI catalog (src/lib/data.ts).
 */

export interface StripeProduct {
  priceId: string;
  paymentLink: string;
  price: number;
}

export const stripeProducts: Record<string, StripeProduct> = {
  "prod-001": {
    priceId: "price_1U0AxADOzS2DWreiC3lwCBXd",
    paymentLink: "https://buy.stripe.com/dRm3cv7AS3TZcH64Eb4ow01",
    price: 24.99,
  },
  "prod-002": {
    priceId: "price_1U0AxADOzS2DWreiRqrH3Xmi",
    paymentLink: "https://buy.stripe.com/8x26oH2gyduzcH69Yv4ow02",
    price: 39.99,
  },
  "prod-013": {
    priceId: "price_1U0AxADOzS2DWreikl9NXZrq",
    paymentLink: "https://buy.stripe.com/8x200j6wOfCH36w3A74ow03",
    price: 27.99,
  },
  "prod-015": {
    priceId: "price_1U0AxADOzS2DWreio2jTMjtC",
    paymentLink: "https://buy.stripe.com/00w3cvg7o1LR22sgmT4ow04",
    price: 59.99,
  },
  "prod-021": {
    priceId: "price_1U0AxBDOzS2DWreif2aNYjDk",
    paymentLink: "https://buy.stripe.com/3cIcN59J0ainayYc6D4ow05",
    price: 24.99,
  },
  "prod-027": {
    priceId: "price_1U0AxBDOzS2DWreiGo9cOqC2",
    paymentLink: "https://buy.stripe.com/8x2aEX3kC62736w1rZ4ow06",
    price: 69.99,
  },
};

/** Number of products currently live on Stripe. */
export const liveProductCount: number = Object.keys(stripeProducts).length;

/** Look up the Stripe product record for a mock product ID (undefined if not live). */
export function getStripeProduct(productId: string): StripeProduct | undefined {
  return stripeProducts[productId];
}

/** Whether a mock product ID has a real Stripe payment link. */
export function isLiveOnStripe(productId: string): boolean {
  return productId in stripeProducts;
}
