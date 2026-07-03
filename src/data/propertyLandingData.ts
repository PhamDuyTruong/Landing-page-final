type NavigationItem = {
  label: string;
  href: string;
  hasMenu?: boolean;
};

export const navigationItems: readonly NavigationItem[] = [
  { label: 'Gallery', href: '#gallery' },
  { label: 'Overview', href: '#overview' },
  { label: '3D tour', href: '#tour' },
  { label: 'Floor Plans', href: '#plans', hasMenu: true },
  { label: 'Videos', href: '#videos', hasMenu: true },
];

export const propertyDetails = {
  title: '16926 Baederwood',
  location: 'Rockville, Maryland 20855, USA',
  heroImage: {
    src: '/assets/baederwood-hero.png',
    alt: 'Luxury modern home with a pool at dusk',
  },
  stats: [
    { label: 'Beds', value: '4' },
    { label: 'Baths', value: '5' },
    { label: 'Living Area', value: '4' },
    { label: 'Lot Size', value: '11,000' },
  ],
  price: {
    label: 'Offered at',
    value: '$1,350,000',
  },
} as const;

export const brokerDetails = {
  name: 'Jane Doesmith',
  role: 'Lead Broker / REMAX',
  licenseId: '#123456',
  phone: {
    label: '(914) 400-5228',
    href: 'tel:+19144005228',
  },
  email: {
    label: 'jane.doesmith@remax.com',
    href: 'mailto:jane.doesmith@remax.com',
  },
  photo: {
    src: '/assets/jane-doesmith.png',
    alt: 'Jane Doesmith',
  },
} as const;
