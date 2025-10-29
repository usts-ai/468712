import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-200/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              BotGenius
            </span>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-8">
            {['Accueil', 'Fonctionnalités', 'Tarifs', 'Contact'].map((item, index) => (
              <motion.button
                key={item}
                whileHover={{ scale: 1.1, color: '#007BFF' }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 bg-transparent border-none cursor-pointer"
              >
                {item}
              </motion.button>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Démarrer
            </motion.button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200/20"
        >
          <div className="px-4 py-4 space-y-4">
            {['Accueil', 'Fonctionnalités', 'Tarifs', 'Contact'].map((item) => (
              <button
                key={item}
                className="block text-gray-700 hover:text-blue-600 font-medium w-full text-left bg-transparent border-none cursor-pointer"
              >
                {item}
              </button>
            ))}
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-medium">
              Démarrer
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
