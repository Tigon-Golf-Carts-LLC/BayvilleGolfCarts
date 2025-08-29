import LocationPageTemplate from "./LocationPageTemplate";
import { BAYVILLE_AREA_LOCATIONS } from "@/data/bayvilleAreaLocations";

// Bayville area Municipality Location Pages
// All major Bayville area municipalities near Bayville, NJ

export function BayvillePage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'bayville')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function TomsRiverPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'toms-river')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BeachwoodPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'beachwood')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function OceanGatePage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'ocean-gate')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function PineBeachPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'pine-beach')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function IslandHeightsPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'island-heights')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SouthTomsRiverPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'south-toms-river')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SeasideHeightsPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'seaside-heights')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SeasideParkPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'seaside-park')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function LanokaHarborPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'lanoka-harbor')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BerkeleyShoresPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'berkeley-shores')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BarnegatPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'barnegat')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function LaceyTownshipPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'lacey-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ManchesterTownshipPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'manchester-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function OceanTownshipPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'ocean-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function LittleEggHarborPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'little-egg-harbor')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function TuckertonPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'tuckerton')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BarnegatLightPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'barnegat-light')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BeachHavenPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'beach-haven')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SurfCityPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'surf-city')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ShipBottomPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'ship-bottom')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function LongBeachTownshipPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'long-beach-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function StaffordTownshipPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'stafford-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BerkeleyTownshipPage() {
  const municipality = BAYVILLE_AREA_LOCATIONS.find(m => m.slug === 'berkeley-township')!;
  return <LocationPageTemplate municipality={municipality} />;
}