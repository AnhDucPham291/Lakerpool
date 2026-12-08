// Shared by the browser (price preview) and the server (the price that is stored).
export const BASE_FARE = 4.5;
export const RATE_PER_MILE = 1.45;
export const MAX_RIDERS = 4;
// A rider may offer from half to three times the suggested fare.
export const MIN_OFFER_RATIO = 0.5;
export const MAX_OFFER_RATIO = 3;

export const cents = (value: number) => Math.round(value * 100) / 100;

/** A trip total, and each rider's share when the group splits it evenly. */
export function splitFare(total: number, riders: number) {
  const rounded = cents(total);
  return { total: rounded, perRider: cents(rounded / Math.max(1, riders)) };
}

/** The suggested fare for a trip of this distance: the total and each rider's share of it. */
export function tripFare(distanceMiles: number, riders: number) {
  return splitFare(BASE_FARE + RATE_PER_MILE * Math.max(0, distanceMiles), riders);
}

/** The lowest and highest total a rider may offer when the suggested total is `suggestedTotal`. */
export function offerRange(suggestedTotal: number) {
  return { min: cents(suggestedTotal * MIN_OFFER_RATIO), max: cents(suggestedTotal * MAX_OFFER_RATIO) };
}
