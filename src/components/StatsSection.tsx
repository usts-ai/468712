import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const StatsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    { 
      number: '10M+', 
      label: 'Messages traités', 
      icon: '💬',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      number: '99.8%', 
      label: 'Satisfaction client', 
      icon: '⭐',
      color: 'from-yellow-500 to-orange-500'
    },
    { 
      number: '500+', 
      label: 'Entreprises font confiance', 
      icon: '🏢',
      color: 'from-green-500 to-teal-500'
    },
    { 
      number: '24h', 
      label: 'Déploiement express', 
      icon: '🚀',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 30,
            ease: 'linear',
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('data:image/svg+xml,<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="%23ffffff" opacity="0.1"/><circle cx="25" cy="25" r="0.5" fill="%23ffffff" opacity="0.1"/><circle cx="75" cy="75" r="0.8" fill="%23ffffff" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>')`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Nos{' '}
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 200%' }}
            >
              Performances
            </motion.span>{' '}
            Exceptionnelles
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Des chiffres qui parlent d'eux-mêmes et témoignent de l'excellence 
            de notre technologie d'intelligence artificielle conversationnelle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.1,
                rotateY: 5,
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)'
              }}
              className="text-center group"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg`}
                >
                  <span className="text-2xl">{stat.icon}</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                  className="text-4xl sm:text-5xl font-bold text-white mb-2"
                >
                  {stat.number}
                </motion.div>
                
                <p className="text-gray-300 text-lg font-medium">
                  {stat.label}
                </p>
                
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 1, delay: index * 0.2 + 0.8 }}
                  className={`h-1 bg-gradient-to-r ${stat.color} rounded-full mt-4 origin-left`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl"
      />
      
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-20 -left-20 w-60 h-60 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-xl"
      />
    </section>
  );
};

export default StatsSection;
