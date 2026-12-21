/** Shipping address as sent by the checkout form (all fields optional there). */
export interface Address {
  line1?: string;
  city?: string;
  country?: string;
}

/** Flat shipping rate per country code */
const RATES: Record<string, number> = { US: 5, CA: 8, GB: 9, IN: 4 };

/** Rate for every other country */
export const INTERNATIONAL = 15;

export function shippingCost(address: Address): number {
  if (!address) return INTERNATIONAL;
  const country = address.country!.toUpperCase();
  return RATES[country] ?? INTERNATIONAL;
}
