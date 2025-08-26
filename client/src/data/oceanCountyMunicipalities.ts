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

export const OCEAN_COUNTY_MUNICIPALITIES: Municipality[] = [
  { name: 'Bayville', type: 'Village', slug: 'bayville', url: '/bayville-golf-carts', population: 20512, coordinates: { lat: 39.9090, lng: -74.1521 } },
  { name: 'Toms River', type: 'Township', slug: 'toms-river', url: '/toms-river-golf-carts', population: 95438, coordinates: { lat: 39.9537, lng: -74.1979 } },
  { name: 'Beachwood', type: 'City', slug: 'beachwood', url: '/beachwood-golf-carts', population: 11045, coordinates: { lat: 39.9409, lng: -74.1890 } },
  { name: 'Ocean Gate', type: 'Town', slug: 'ocean-gate', url: '/ocean-gate-golf-carts', population: 2011, coordinates: { lat: 39.9262, lng: -74.1357 } },
  { name: 'Pine Beach', type: 'Town', slug: 'pine-beach', url: '/pine-beach-golf-carts', population: 2127, coordinates: { lat: 39.9293, lng: -74.1579 } },
  { name: 'Island Heights', type: 'Town', slug: 'island-heights', url: '/island-heights-golf-carts', population: 1673, coordinates: { lat: 39.9387, lng: -74.1451 } },
  { name: 'South Toms River', type: 'Town', slug: 'south-toms-river', url: '/south-toms-river-golf-carts', population: 3684, coordinates: { lat: 39.9293, lng: -74.2179 } },
  { name: 'Seaside Heights', type: 'City', slug: 'seaside-heights', url: '/seaside-heights-golf-carts', population: 2887, coordinates: { lat: 39.9443, lng: -74.0732 } },
  { name: 'Seaside Park', type: 'Town', slug: 'seaside-park', url: '/seaside-park-golf-carts', population: 1579, coordinates: { lat: 39.9293, lng: -74.0779 } },
  { name: 'Lanoka Harbor', type: 'Village', slug: 'lanoka-harbor', url: '/lanoka-harbor-golf-carts', population: 2181, coordinates: { lat: 39.8690, lng: -74.1615 } },
  { name: 'Berkeley Shores', type: 'Village', slug: 'berkeley-shores', url: '/berkeley-shores-golf-carts', population: 1240, coordinates: { lat: 39.8935, lng: -74.1757 } },
  { name: 'Barnegat', type: 'Township', slug: 'barnegat', url: '/barnegat-golf-carts', population: 22266, coordinates: { lat: 39.7518, lng: -74.2224 } },
  { name: 'Lacey Township', type: 'Township', slug: 'lacey-township', url: '/lacey-township-golf-carts', population: 27644, coordinates: { lat: 39.8579, lng: -74.2043 } },
  { name: 'Manchester Township', type: 'Township', slug: 'manchester-township', url: '/manchester-township-golf-carts', population: 43070, coordinates: { lat: 39.9559, lng: -74.2979 } },
  { name: 'Ocean Township', type: 'Township', slug: 'ocean-township', url: '/ocean-township-golf-carts', population: 8570, coordinates: { lat: 39.9687, lng: -74.2287 } },
  { name: 'Little Egg Harbor', type: 'Township', slug: 'little-egg-harbor', url: '/little-egg-harbor-golf-carts', population: 20065, coordinates: { lat: 39.6218, lng: -74.2779 } },
  { name: 'Tuckerton', type: 'Town', slug: 'tuckerton', url: '/tuckerton-golf-carts', population: 3347, coordinates: { lat: 39.6043, lng: -74.3418 } },
  { name: 'Barnegat Light', type: 'Town', slug: 'barnegat-light', url: '/barnegat-light-golf-carts', population: 574, coordinates: { lat: 39.7568, lng: -74.1090 } },
  { name: 'Beach Haven', type: 'Town', slug: 'beach-haven', url: '/beach-haven-golf-carts', population: 1170, coordinates: { lat: 39.5593, lng: -74.2443 } },
  { name: 'Surf City', type: 'Town', slug: 'surf-city', url: '/surf-city-golf-carts', population: 1205, coordinates: { lat: 39.6640, lng: -74.1651 } },
  { name: 'Ship Bottom', type: 'Town', slug: 'ship-bottom', url: '/ship-bottom-golf-carts', population: 1156, coordinates: { lat: 39.6443, lng: -74.1779 } },
  { name: 'Long Beach Township', type: 'Township', slug: 'long-beach-township', url: '/long-beach-township-golf-carts', population: 3051, coordinates: { lat: 39.6443, lng: -74.1779 } },
  { name: 'Stafford Township', type: 'Township', slug: 'stafford-township', url: '/stafford-township-golf-carts', population: 26535, coordinates: { lat: 39.7540, lng: -74.3043 } },
  { name: 'Berkeley Township', type: 'Township', slug: 'berkeley-township', url: '/berkeley-township-golf-carts', population: 43754, coordinates: { lat: 39.9287, lng: -74.2679 } }
];