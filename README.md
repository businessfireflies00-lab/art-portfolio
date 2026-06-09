# Art Portfolio Website

A modern personal art portfolio website built with React, Vite, and Tailwind CSS. Designed for the North American market with Etsy integration.

## 🎨 Features

- **Home Page**: Hero section, featured collection, artist preview, testimonials
- **Gallery**: Masonry grid layout with category filtering
- **Shop**: Product listings with Etsy purchase links
- **About**: Artist bio, creative process, and materials information
- **Contact**: Contact form and social media links

## 🛠️ Tech Stack

- **Framework**: React + Vite + TypeScript
- **Styling**: Tailwind CSS (custom color palette)
- **Routing**: React Router
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
├── pages/
│   ├── Home.tsx
│   ├── Gallery.tsx
│   ├── Shop.tsx
│   ├── About.tsx
│   └── Contact.tsx
├── data/
│   └── products.ts
├── styles/
│   └── index.css
└── main.tsx
```

## 🎨 Customization

### Update Products/Artworks

Edit `src/data/products.ts`:

```typescript
export const products: Product[] = [
  {
    id: '1',
    title: 'Your Product',
    description: 'Description',
    price: 24.99,
    category: 'print',
    images: ['/images/products/your-image.jpg'],
    etsyUrl: 'https://etsy.com/listing/...',
    inStock: true,
  },
  // ...
];
```

### Update Branding

1. **Logo/Edit**: `src/components/layout/Header.tsx`
2. **Footer**: `src/components/layout/Footer.tsx`
3. **Colors**: `tailwind.config.js`

```js
theme: {
  extend: {
    colors: {
      'canvas': '#faf9f6',
      'charcoal': '#2c2c2c',
      'accent': '#c9a77c',
      'soft-pink': '#f5e6e0',
    },
  },
}
```

## 🌐 Deployment

This project is configured for Vercel deployment.

### Deploy to Vercel

1. Push code to GitHub
2. Visit [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Deploy!

### Manual Deployment

```bash
npm install -g vercel
vercel
```

## 📝 License

© 2026 Art Studio. All rights reserved.

---

Made with ❤️ using React + Vite
