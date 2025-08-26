import LocationPageTemplate from "./LocationPageTemplate";
import { OCEAN_COUNTY_MUNICIPALITIES } from "@/data/oceanCountyMunicipalities";

// Ocean County Municipality Location Pages
// All major Ocean County municipalities near Bayville, NJ

export function BayvillePage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'bayville')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function TomsRiverPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'toms-river')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BeachwoodPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'beachwood')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function OceanGatePage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'ocean-gate')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function PineBeachPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'pine-beach')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function IslandHeightsPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'island-heights')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SouthTomsRiverPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'south-toms-river')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SeasideHeightsPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'seaside-heights')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SeasideParkPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'seaside-park')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function LanokaHarborPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'lanoka-harbor')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BerkeleyShoresPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'berkeley-shores')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BarnegatPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'barnegat')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function LaceyTownshipPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'lacey-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ManchesterTownshipPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'manchester-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function OceanTownshipPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'ocean-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function LittleEggHarborPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'little-egg-harbor')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function TuckertonPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'tuckerton')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BarnegatLightPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'barnegat-light')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BeachHavenPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'beach-haven')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SurfCityPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'surf-city')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ShipBottomPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'ship-bottom')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function LongBeachTownshipPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'long-beach-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function StaffordTownshipPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'stafford-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BerkeleyTownshipPage() {
  const municipality = OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === 'berkeley-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}