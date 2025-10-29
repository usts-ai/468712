import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: 'Produit',
      links: ['Fonctionnalités', 'Tarifs', 'API', 'Documentation', 'Support']
    },
    {
      title: 'Entreprise',
      links: ['À propos', 'Carrières', 'Presse', 'Partenaires', 'Contact']
    },
    {
      title: 'Ressources',
      links: ['Blog', 'Guides', 'Webinaires', 'Cas d\'usage', 'FAQ']
    },
    {
      title: 'Légal',
      links: ['Confidentialité', 'CGU', 'Cookies', 'RGPD', 'Sécurité']
    }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'GitHub', icon: '👨‍💻', url: '#' },
    { name: 'Discord', icon: '🎮', url: '#' }
  ];

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            ease: 'linear',
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('data:image/svg+xml,<svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.1"><circle cx="40" cy="40" r="1"/><circle cx="20" cy="20" r="0.5"/><circle cx="60" cy="60" r="0.8"/></g></svg>')`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg"
                >
                  <span className="text-white font-bold">AI</span>
                </motion.div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  BotGenius
                </span>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                La plateforme de référence pour créer des bots IA conversationnels 
                ultra-performants. Transformez votre service client avec l'intelligence 
                artificielle de nouvelle génération.
              </p>

              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    whileHover={{ 
                      scale: 1.2, 
                      y: -2,
                      boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)'
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all duration-300"
                  >
                    <span className="text-lg">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-4 text-white">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <motion.li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#60A5FA' }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              <p>&copy; 2024 BotGenius. Tous droits réservés.</p>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span>Service opérationnel</span>
              </motion.div>
              
              <motion.a
                href="#"
                whileHover={{ color: '#60A5FA' }}
                className="hover:text-blue-400 transition-colors duration-200"
              >
                Status
              </motion.a>
              
              <motion.a
                href="#"
                whileHover={{ color: '#60A5FA' }}
                className="hover:text-blue-400 transition-colors duration-200"
              >
                Mentions légales
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ x: [-100, 100, -100] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-2xl"
      />
    </footer>
  );
};

export default Footer;
