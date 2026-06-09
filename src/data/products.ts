export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'print' | 'card' | 'original' | 'custom';
  images: string[];
  etsyUrl?: string;
  inStock: boolean;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    title: 'Floral Dreams - Hand-painted Greeting Card',
    description: 'Original watercolor greeting card, perfect for any occasion. Blank inside for your message.',
    price: 8.99,
    category: 'card',
    images: ['/images/products/floral-card.jpg'],
    etsyUrl: 'https://etsy.com/listing/...',
    inStock: true,
    featured: true,
  },
  {
    id: '2',
    title: 'Sunset Garden - Art Print',
    description: 'High-quality giclée print of original watercolor painting. Available in multiple sizes.',
    price: 24.99,
    category: 'print',
    images: ['/images/products/sunset-print.jpg'],
    etsyUrl: 'https://etsy.com/listing/...',
    inStock: true,
    featured: true,
  },
  {
    id: '3',
    title: 'Mountain Landscape - Original Painting',
    description: 'Original watercolor painting on professional-grade paper. Signed by the artist.',
    price: 189.99,
    category: 'original',
    images: ['/images/products/mountain-original.jpg'],
    etsyUrl: 'https://etsy.com/listing/...',
    inStock: true,
  },
];

export const artworks = [
  {
    id: 'a1',
    title: 'Morning Light',
    medium: 'Watercolor',
    year: 2024,
    image: '/images/artworks/morning-light.jpg',
    description: 'Capturing the peaceful serenity of dawn.',
  },
  {
    id: 'a2',
    title: 'Urban Sketches',
    medium: 'Ink & Watercolor',
    year: 2024,
    image: '/images/artworks/urban-sketches.jpg',
    description: 'City life captured in moments.',
  },
  {
    id: 'a3',
    title: 'Botanical Study',
    medium: 'Watercolor',
    year: 2023,
    image: '/images/artworks/botanical.jpg',
    description: 'Detailed study of native flora.',
  },
];

export const testimonials = [
  {
    id: 't1',
    name: 'Sarah M.',
    text: 'Absolutely beautiful cards! The attention to detail is amazing.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Jennifer K.',
    text: 'I ordered a custom piece and it exceeded my expectations. Highly recommend!',
    rating: 5,
  },
];
