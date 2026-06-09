import { useState } from 'react';
import { motion } from 'framer-motion';
import { artworks } from '../data/products';

const Gallery = () => {
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Works' },
    { id: 'watercolor', name: 'Watercolor' },
    { id: 'ink', name: 'Ink & Wash' },
    { id: 'sketch', name: 'Sketches' },
  ];

  return (
    <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl mb-4 text-charcoal">Gallery</h1>
          <p className="text-gray-600 text-lg">A collection of my original artwork</p>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  filter === cat.id
                    ? 'bg-charcoal text-white'
                    : 'bg-gray-100 text-charcoal hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {artworks.map((artwork, index) => (
            <motion.div
              key={artwork.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] bg-gray-200 rounded-xl overflow-hidden">
                <span className="absolute inset-0 flex items-center justify-center text-gray-400">
                  {artwork.title}
                </span>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <div className="mt-4">
                <h3 className="font-serif text-xl">{artwork.title}</h3>
                <p className="text-gray-500 text-sm">{artwork.medium} • {artwork.year}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-charcoal text-charcoal rounded-full hover:bg-charcoal hover:text-white transition-colors duration-300">
            Load More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
