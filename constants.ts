import { Product, NavLink, Testimonial, LookbookItem } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Collection', href: '#collection' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Philosophy', href: '#story' },
  { label: 'New Arrivals', href: '#new-arrivals' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Nebula Parka // Matte',
    price: '$450',
    category: 'Outerwear',
    image: 'https://picsum.photos/600/800?random=1',
    tag: 'Best Seller'
  },
  {
    id: '2',
    name: 'Strata Cargo V2',
    price: '$280',
    category: 'Bottoms',
    image: 'https://picsum.photos/600/800?random=2',
    tag: 'New'
  },
  {
    id: '3',
    name: 'Core Heavyweight Hoodie',
    price: '$180',
    category: 'Tops',
    image: 'https://picsum.photos/600/800?random=3'
  },
  {
    id: '4',
    name: 'Velocity Tech Runner',
    price: '$320',
    category: 'Footwear',
    image: 'https://picsum.photos/600/800?random=4'
  }
];

export const NEW_ARRIVALS: Product[] = [
  { id: '5', name: 'Flux Overshirt', price: '$210', category: 'Tops', image: 'https://picsum.photos/600/800?random=5' },
  { id: '6', name: 'Void Runner Hat', price: '$65', category: 'Accessories', image: 'https://picsum.photos/600/800?random=6' },
  { id: '7', name: 'Tactical Vest 09', price: '$290', category: 'Outerwear', image: 'https://picsum.photos/600/800?random=7' },
  { id: '8', name: 'Silt Dye Tee', price: '$95', category: 'Tops', image: 'https://picsum.photos/600/800?random=8' },
  { id: '9', name: 'Nomad Scarf', price: '$120', category: 'Accessories', image: 'https://picsum.photos/600/800?random=9' },
  { id: '10', name: 'Echo Tote', price: '$150', category: 'Bags', image: 'https://picsum.photos/600/800?random=10' },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb1',
    title: 'Vol. 01 – Urban Control',
    subtitle: 'Navigating the concrete grid with precision.',
    image: 'https://picsum.photos/1200/1000?random=11',
    align: 'left'
  },
  {
    id: 'lb2',
    title: 'Vol. 02 – Soft Motion',
    subtitle: 'Fluidity in structure. Comfort in chaos.',
    image: 'https://picsum.photos/1200/1000?random=12',
    align: 'right'
  },
  {
    id: 'lb3',
    title: 'New Season Editorial',
    subtitle: 'Drift in style. The matte revolution.',
    image: 'https://picsum.photos/1200/1000?random=13',
    align: 'left'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "The texture is unlike anything else. It absorbs light rather than reflecting it. Pure stealth luxury.",
    author: "Alex V.",
    role: "Creative Director"
  },
  {
    id: 't2',
    quote: "DriftWave captures the exact intersection of comfort and high-end technical design. My daily uniform.",
    author: "Jordan K.",
    role: "Architect"
  },
  {
    id: 't3',
    quote: "Finally, a brand that understands the nuance of 'heavyweight' without the stiffness. Impeccable.",
    author: "Casey R.",
    role: "Musician"
  }
];