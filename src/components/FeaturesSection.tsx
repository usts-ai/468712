import React from 'react';
import { motion } from 'framer-motion';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: '🤖',
      title: 'Intelligence Artificielle Avancée',
      description: 'Bots équipés de l\'API Grok pour des conversations ultra-naturelles et contextuelles.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '💬',
      title: 'Multi-Plateforme',
      description: 'Déployez vos bots simultanément sur Telegram et WhatsApp avec une seule configuration.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🎭',
      title: 'Comportement Humain',
      description: 'Simulation parfaite des actions humaines : statuts, réactions, délais de frappe naturels.',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: '📱',
      title: 'Médias Interactifs',
      description: 'Envoi intelligent de photos, vidéos, messages vocaux et documents selon le contexte.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: '⚡',
      title: 'Performances Ultra-Rapides',
      description: 'Réponses instantanées grâce à notre infrastructure cloud optimisée et scalable.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: '🛡️',
      title: 'Sécurité Maximale',
      description: 'Chiffrement end-to-end et conformité totale avec les politiques des plateformes.',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Fonctionnalités{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Révolutionnaires
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les capacités extraordinaires qui font de nos bots IA 
            les assistants conversationnels les plus avancés du marché.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)'
              }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
              >
                <span className="text-3xl">{feature.icon}</span>
              </motion.div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                viewport={{ once: true }}
                className={`h-1 bg-gradient-to-r ${feature.color} rounded-full mt-6`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
