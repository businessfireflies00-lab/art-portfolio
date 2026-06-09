import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-4xl md:text-5xl mb-4 text-charcoal">About the Artist</h1>
          <p className="text-gray-600 text-lg">The story behind the brushstrokes</p>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-16"
        >
          <div className="aspect-square bg-gray-200 rounded-2xl flex items-center justify-center">
            <span className="text-gray-400">Artist Portrait</span>
          </div>
          <div>
            <h2 className="font-serif text-2xl mb-4">Hello, I'm the Artist</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              I've been painting for as long as I can remember. What started as childhood
              curiosity has blossomed into a lifelong passion for watercolor and ink art.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Each piece I create is an exploration of light, color, and emotion. Whether
              it's a delicate floral study or a sweeping landscape, my goal is to capture
              moments of beauty that might otherwise go unnoticed.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Based in North America, I ship my work worldwide, bringing handcrafted
              art to homes across the globe.
            </p>
          </div>
        </motion.div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="font-serif text-2xl mb-8 text-center">My Process</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-accent font-serif text-2xl">1</span>
              </div>
              <h3 className="font-semibold mb-2">Inspiration</h3>
              <p className="text-gray-600 text-sm">
                From nature walks to city streets, I find inspiration everywhere I go.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-accent font-serif text-2xl">2</span>
              </div>
              <h3 className="font-semibold mb-2">Creation</h3>
              <p className="text-gray-600 text-sm">
                Using professional-grade materials, each piece is painted with care and attention.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-accent font-serif text-2xl">3</span>
              </div>
              <h3 className="font-semibold mb-2">Delivery</h3>
              <p className="text-gray-600 text-sm">
                Carefully packaged and shipped with love to your door.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Materials Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-soft-pink/30 rounded-2xl p-8"
        >
          <h2 className="font-serif text-2xl mb-6 text-center">Materials & Quality</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Paints</h3>
              <p className="text-gray-600 text-sm">
                Professional-grade watercolors from leading brands, ensuring
                vibrant colors and lightfast longevity.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Paper</h3>
              <p className="text-gray-600 text-sm">
                100% cotton, acid-free watercolor paper that preserves your
                artwork for generations.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Inks</h3>
              <p className="text-gray-600 text-sm">
                High-quality archival inks for crisp, permanent linework.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Packaging</h3>
              <p className="text-gray-600 text-sm">
                Eco-friendly packaging materials that protect your art while
                minimizing environmental impact.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-4">Interested in a custom piece?</p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-charcoal text-white rounded-full hover:bg-accent transition-colors duration-300"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
