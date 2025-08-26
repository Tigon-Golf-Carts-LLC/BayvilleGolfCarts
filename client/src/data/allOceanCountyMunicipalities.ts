import { OCEAN_COUNTY_MUNICIPALITIES, Municipality } from './oceanCountyMunicipalities';

// All Ocean County municipalities
export const ALL_OCEAN_COUNTY_MUNICIPALITIES = {
  'Ocean County': OCEAN_COUNTY_MUNICIPALITIES
};

// Flattened list of all municipalities
export const OCEAN_COUNTY_MUNICIPALITIES_LIST = [
  ...OCEAN_COUNTY_MUNICIPALITIES
];

// Helper function to get municipality by slug
export const getMunicipalityBySlug = (slug: string): Municipality | undefined => {
  return OCEAN_COUNTY_MUNICIPALITIES_LIST.find(municipality => municipality.slug === slug);
};

// Export the types
export type { Municipality };