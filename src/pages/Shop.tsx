import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { products } from '../data/products';

const Shop = () => {
  const [category, setCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'print', name: 'Art Prints' },
    { id: 'card', name: 'Greeting Cards' },
    { id: 'original', name: 'Original Art' },
    { id: 'custom', name: 'Commissions' },
  ];

  const filteredProducts = category === 'all'
    ? products
    : products.filter(p => p.category === category);

  return (
    <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl mb-4 text-charcoal">Shop</h1>
          <p className="text-gray-600 text-lg mb-6">Handcrafted goods, delivered to your door</p>
          <a
            href="https://etsy.com/shop/artstudio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-accent hover:text-charcoal transition-colors font-medium"
          >
            Visit My Etsy Shop
            <ExternalLink size={16} className="ml-2" />
          </a>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  category === cat.id
                    ? 'bg-charcoal text-white'
                    : 'bg-gray-100 text-charcoal hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative aspect-square bg-gray-200 flex items-center justify-center overflow-hidden">
                <span className="text-gray-400">Product Image</span>
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-medium">Out of Stock</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl mb-2">{product.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-lg">${product.price}</span>
                  {product.etsyUrl ? (
                    <a
                      href={product.etsyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center px-4 py-2 rounded-full text-sm transition-colors ${
                        product.inStock
                          ? 'bg-accent text-white hover:bg-charcoal'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      onClick={(e) => !product.inStock && e.preventDefault()}
                    >
                      {product.inStock ? (
                        <>
                          Buy on Etsy
                          <ExternalLink size={14} className="ml-2" />
                        </>
                      ) : (
                        'Sold Out'
                      )}
                    </a>
                  ) : (
                    <button
                      className="px-4 py-2 bg-accent text-white rounded-full text-sm hover:bg-charcoal transition-colors"
                    >
                      Inquire
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Shipping Info */}
        <div className="mt-16 bg-soft-pink/30 rounded-2xl p-8">
          <h2 className="font-serif text-2xl mb-4 text-center">Shipping Information</h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <h3 className="font-semibold mb-2">Processing Time</h3>
              <p className="text-gray-600 text-sm">1-3 business days</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">North America</h3>
              <p className="text-gray-600 text-sm">3-7 business days</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">International</h3>
              <p className="text-gray-600 text-sm">7-14 business days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
