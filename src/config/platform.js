/**
 * Platform configuration — single place for product-level switches and wording.
 *
 * Jesta starts as a volunteering platform. The data model already carries a
 * listing `type` ("volunteer" | "paid") so a business / paid-gigs side can be
 * turned on later without reshaping every screen: flip `paidListings`, then
 * add the paid-specific UI behind `isPaid(listing)`.
 */

export const FEATURES = {
  /** Allow organizations to post paid gigs next to volunteer opportunities. */
  paidListings: false,
};

export const LISTING_TYPES = {
  VOLUNTEER: "volunteer",
  PAID: "paid", // reserved for the future business side
};

/** Roles used across chat, profiles and the sidebar mode switch. */
export const ROLES = {
  VOLUNTEER: "volunteer",
  ORG: "org",
};

export const BRAND = {
  name: "גסטה",
  tagline: "התנדבות קרובה אליך",
  version: "v0.2.0",
};

/** Hebrew copy that changes with the role/listing type, kept in one place. */
export const COPY = {
  listing: "התנדבות",
  listingPlural: "התנדבויות",
  volunteer: "מתנדב/ת",
  volunteers: "מתנדבים",
  org: "ארגון",
  orgs: "ארגונים",
};

export const isPaid = (listing) =>
  FEATURES.paidListings && listing?.type === LISTING_TYPES.PAID;

/** Short label for the map pin / card corner. */
export function listingBadge(listing) {
  if (isPaid(listing) && listing.compensation) return `₪${listing.compensation.hourly}`;
  return `${listing.durationHours} ש׳`;
}
