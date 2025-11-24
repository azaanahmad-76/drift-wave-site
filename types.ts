export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
  tag?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  align: 'left' | 'right';
}