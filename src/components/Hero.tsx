import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ChevronRight, Leaf, Truck } from 'lucide-react';

interface HeroProps {
  onQuoteClick: () => void;
  language: 'de' | 'en';
}

const Hero: React.FC<HeroProps> = ({ onQuoteClick, language }) => {
  const controls = useAnimation();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    controls.start('visible');
  }, [controls]);

  const translations = {
    de: {
      delivering: 'Liefern',
      greenSolutions: 'Grüne Lösungen',
      tagline: 'Einen Kilometer nach dem anderen',
      description: 'Revolutionäre umweltfreundliche Liefer-, Logistik- und Reinigungsdienste, angetrieben von unserer 87% elektrischen Flotte und CO2-neutralen Operationen.',
      cta: 'Kostenloses Angebot erhalten'
    },
    en: {
      delivering: 'Delivering',
      greenSolutions: 'Green Solutions',
      tagline: 'One Mile at a Time',
      description: 'Revolutionary eco-friendly delivery, logistics, and cleaning services powered by our 87% electric fleet and carbon-neutral operations.',
      cta: 'Get a Carbon-Neutral Quote'
    }
  };

  const t = translations[language];

  const leafVariants = {
    hidden: { opacity: 0, y: 20, rotate: 0 },
    visible: {
      opacity: 1,
      y: 0,
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 0.8,
        rotate: {
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut"
        }
      }
    }
  };

  const truckVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.2,
        delay: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 overflow-hidden pt-32">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [0, -100],
              x: Math.random() * 100 - 50,
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${80 + Math.random() * 20}%`,
            }}
          >
            <Leaf className="w-4 h-4 text-emerald-400 opacity-60" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              className="flex items-center justify-center lg:justify-start mb-6"
              variants={leafVariants}
              initial="hidden"
              animate={controls}
            >
              <div className="flex space-x-2">
                <Leaf className="w-8 h-8 text-emerald-400" />
                <Leaf className="w-6 h-6 text-lime-400" />
                <Leaf className="w-4 h-4 text-teal-400" />
              </div>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {t.delivering}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
                {t.greenSolutions}
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-emerald-100 mb-4">
              {t.tagline}
            </p>
            
            <p className="text-lg text-emerald-200 mb-10 max-w-xl mx-auto lg:mx-0">
              {t.description}
            </p>

            <motion.button
              onClick={onQuoteClick}
              className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-lime-500 text-white font-semibold rounded-full text-lg transition-all duration-300 hover:from-emerald-400 hover:to-lime-400 hover:shadow-2xl hover:shadow-emerald-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t.cta}
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-lime-400 opacity-0 group-hover:opacity-20 transition-opacity blur-xl"></div>
            </motion.button>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="relative"
            variants={truckVariants}
            initial="hidden"
            animate={controls}
          >
            <div className="relative">
              {/* Truck Icon with Glow Effect */}
              <motion.div
                className="relative mx-auto w-64 h-64 flex items-center justify-center"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-lime-500 rounded-full opacity-20 blur-3xl"></div>
                <Truck className="w-32 h-32 text-emerald-400 relative z-10" />
                
                {/* Floating Leaves Around Truck */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    animate={{
                      rotate: 360,
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity, delay: i * 0.2 }
                    }}
                    style={{
                      left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 8)}%`,
                      top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 8)}%`,
                    }}
                  >
                    <Leaf className="w-6 h-6 text-lime-400 opacity-60" />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-emerald-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-emerald-400 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;