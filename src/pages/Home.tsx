import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { products, testimonials } from '../data/products';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <motion.h1
              variants={itemVariants}
              className="font-serif text-5xl md:text-7xl font-medium mb-6 text-charcoal"
            >
              Hand-painted Art for Your Life
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-8"
            >
              Original watercolor paintings, handcrafted greeting cards, and custom commissions
              made with love and attention to detail.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center px-8 py-3 bg-charcoal text-white rounded-full hover:bg-accent transition-colors duration-300"
              >
                Shop Collection
                <ArrowRight className="ml-2" size={18} />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-charcoal text-charcoal rounded-full hover:bg-charcoal hover:text-white transition-colors duration-300"
              >
                View Gallery
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-soft-pink/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">Featured Collection</h2>
            <p className="text-gray-600">Handpicked favorites from our shop</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.filter(p => p.featured).map((product) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="aspect-square bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">Product Image</span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl mb-2">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lg">${product.price}</span>
                    <a
                      href={product.etsyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-charcoal transition-colors text-sm font-medium"
                    >
                      Buy on Etsy →
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="bg-gray-200 aspect-square rounded-2xl flex items-center justify-center">
              <span className="text-gray-400">Artist Photo</span>
            </motion.div>
            <motion.div variants={itemVariants}>
              <h2 className="font-serif text-3xl md:text-4xl mb-6">About the Artist</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Welcome to my studio! I'm a watercolor artist passionate about capturing
                the beauty of everyday moments. Each piece is hand-painted with care,
                using professional-grade materials to ensure lasting quality.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                From delicate floral designs to heartfelt greeting cards, my work celebrates
                the art of personal connection through handmade goods.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center text-accent hover:text-charcoal transition-colors font-medium"
              >
                Learn More About My Process
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">What Customers Say</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                className="bg-white/5 backdrop-blur rounded-xl p-6"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">"{testimonial.text}"</p>
                <p className="text-sm text-gray-400">— {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2 variants={itemVariants} className="font-serif text-3xl md:text-4xl mb-6">
            Looking for Something Custom?
          </motion.h2>
          <motion.p variants={itemVariants} className="text-gray-600 mb-8 text-lg">
            I'd love to create a unique piece just for you. Reach out to discuss
            your vision and let's bring it to life together.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-charcoal text-white rounded-full hover:bg-accent transition-colors duration-300"
            >
              Request a Commission
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
