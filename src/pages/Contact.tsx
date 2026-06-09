import { motion } from 'framer-motion';
import { Mail, Instagram, Facebook, Pinterest } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-4xl md:text-5xl mb-4 text-charcoal">Get in Touch</h1>
          <p className="text-gray-600 text-lg">Questions, custom orders, or just want to say hello?</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-serif text-2xl mb-6">Send a Message</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                >
                  <option value="">Select a topic</option>
                  <option value="commission">Custom Commission</option>
                  <option value="order">Order Inquiry</option>
                  <option value="wholesale">Wholesale Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none"
                  placeholder="Tell me about your project or question..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-charcoal text-white rounded-lg hover:bg-accent transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="font-serif text-2xl mb-6">Other Ways to Connect</h2>

            <div className="space-y-6">
              <a
                href="mailto:hello@artstudio.com"
                className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-soft-pink/30 transition-colors"
              >
                <Mail className="text-accent" size={24} />
                <div className="ml-4">
                  <p className="font-medium">Email</p>
                  <p className="text-gray-600 text-sm">hello@artstudio.com</p>
                </div>
              </a>

              <a
                href="https://etsy.com/shop/artstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-soft-pink/30 transition-colors"
              >
                <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center text-white text-xs font-bold">
                  E
                </div>
                <div className="ml-4">
                  <p className="font-medium">Etsy Shop</p>
                  <p className="text-gray-600 text-sm">Shop ready-to-ship items</p>
                </div>
              </a>

              <h3 className="font-semibold mt-8 mb-4">Follow on Social</h3>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center hover:bg-soft-pink/30 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} className="text-accent" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center hover:bg-soft-pink/30 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={24} className="text-accent" />
                </a>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center hover:bg-soft-pink/30 transition-colors"
                  aria-label="Pinterest"
                >
                  <Pinterest size={24} className="text-accent" />
                </a>
              </div>
            </div>

            {/* FAQ Teaser */}
            <div className="mt-8 p-6 bg-soft-pink/30 rounded-lg">
              <h3 className="font-semibold mb-3">Quick Answers</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Processing time: 1-3 business days</li>
                <li>• Custom orders: Welcome!</li>
                <li>• International shipping: Available</li>
              </ul>
              <a href="/faq" className="inline-block mt-4 text-accent text-sm hover:underline">
                View full FAQ →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
