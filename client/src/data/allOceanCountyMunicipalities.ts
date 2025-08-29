import { BAYVILLE_AREA_LOCATIONS, Municipality } from './bayvilleAreaLocations';

// All Bayville area locations
export const ALL_BAYVILLE_AREA_LOCATIONS = {
  'Bayville Area': BAYVILLE_AREA_LOCATIONS
};

// Flattened list of all locations
export const BAYVILLE_AREA_LOCATIONS_LIST = [
  ...BAYVILLE_AREA_LOCATIONS
];

// Helper function to get location by slug
export const getLocationBySlug = (slug: string): Municipality | undefined => {
  return BAYVILLE_AREA_LOCATIONS_LIST.find(location => location.slug === slug);
};

// Export the types
export type { Municipality };