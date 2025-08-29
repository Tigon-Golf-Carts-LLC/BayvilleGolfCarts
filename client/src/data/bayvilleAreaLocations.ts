export interface Municipality {
  name: string;
  type: 'Town' | 'City' | 'Village' | 'Township';
  slug: string;
  url: string;
  population: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const BAYVILLE_AREA_LOCATIONS: Municipality[] = [
  { name: 'Bayville', type: 'Village', slug: 'bayville', url: '/bayville-golf-carts', population: 20512, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Toms River', type: 'Township', slug: 'toms-river', url: '/toms-river-golf-carts', population: 95438, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Beachwood', type: 'City', slug: 'beachwood', url: '/beachwood-golf-carts', population: 11045, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Ocean Gate', type: 'Town', slug: 'ocean-gate', url: '/ocean-gate-golf-carts', population: 2011, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Pine Beach', type: 'Town', slug: 'pine-beach', url: '/pine-beach-golf-carts', population: 2127, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Island Heights', type: 'Town', slug: 'island-heights', url: '/island-heights-golf-carts', population: 1673, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'South Toms River', type: 'Town', slug: 'south-toms-river', url: '/south-toms-river-golf-carts', population: 3684, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Seaside Heights', type: 'City', slug: 'seaside-heights', url: '/seaside-heights-golf-carts', population: 2887, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Seaside Park', type: 'Town', slug: 'seaside-park', url: '/seaside-park-golf-carts', population: 1579, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Lanoka Harbor', type: 'Village', slug: 'lanoka-harbor', url: '/lanoka-harbor-golf-carts', population: 2181, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Berkeley Shores', type: 'Village', slug: 'berkeley-shores', url: '/berkeley-shores-golf-carts', population: 1240, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Barnegat', type: 'Township', slug: 'barnegat', url: '/barnegat-golf-carts', population: 22266, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Lacey Township', type: 'Township', slug: 'lacey-township', url: '/lacey-township-golf-carts', population: 27644, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Manchester Township', type: 'Township', slug: 'manchester-township', url: '/manchester-township-golf-carts', population: 43070, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Ocean Township', type: 'Township', slug: 'ocean-township', url: '/ocean-township-golf-carts', population: 8570, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Little Egg Harbor', type: 'Township', slug: 'little-egg-harbor', url: '/little-egg-harbor-golf-carts', population: 20065, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Tuckerton', type: 'Town', slug: 'tuckerton', url: '/tuckerton-golf-carts', population: 3347, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Barnegat Light', type: 'Town', slug: 'barnegat-light', url: '/barnegat-light-golf-carts', population: 574, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Beach Haven', type: 'Town', slug: 'beach-haven', url: '/beach-haven-golf-carts', population: 1170, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Surf City', type: 'Town', slug: 'surf-city', url: '/surf-city-golf-carts', population: 1205, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Ship Bottom', type: 'Town', slug: 'ship-bottom', url: '/ship-bottom-golf-carts', population: 1156, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Long Beach Township', type: 'Township', slug: 'long-beach-township', url: '/long-beach-township-golf-carts', population: 3051, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Stafford Township', type: 'Township', slug: 'stafford-township', url: '/stafford-township-golf-carts', population: 26535, coordinates: { lat: 39.9106, lng: -74.1569 } },
  { name: 'Berkeley Township', type: 'Township', slug: 'berkeley-township', url: '/berkeley-township-golf-carts', population: 43754, coordinates: { lat: 39.9106, lng: -74.1569 } }
];