import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Truck, Package, UtensilsCrossed, Sparkles, Home, MapPin, Clock, Shield } from 'lucide-react';

interface ServicesGridProps {
  language: 'de' | 'en';
}

const ServicesGrid: React.FC<ServicesGridProps> = ({ language }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const translations = {
    de: {
      title: 'Unsere',
      titleHighlight: 'Grünen Dienstleistungen',
      subtitle: 'Umfassende nachhaltige Lösungen für alle Ihre Liefer-, Logistik- und Reinigungsanforderungen',
      services: {
        moving: {
          title: 'Umzugsdienste',
          description: 'Umweltfreundliche Wohn- und Geschäftsumzüge mit emissionsfreien Fahrzeugen'
        },
        logistics: {
          title: 'Logistiklösungen',
          description: 'Intelligente Routenoptimierung und Echtzeit-Tracking für nachhaltigen Versand'
        },
        food: {
          title: 'Essenslieferung',
          description: 'Vom Bauernhof zum Tisch Lieferung mit biologisch abbaubarer Verpackung und Elektrofahrrädern'
        },
        cleaning: {
          title: 'Reinigungsdienste',
          description: '100% umweltfreundliche Reinigungslösungen für Häuser, Büros und Industrie'
        }
      },
      features: {
        sameDay: 'Lieferung am selben Tag',
        sameDayDesc: 'Express-Service mit null Emissionen',
        tracking: '24/7 Verfolgung',
        trackingDesc: 'Echtzeitüberwachung und Updates',
        insured: '100% Versichert',
        insuredDesc: 'Vollständiger Schutz für alle Sendungen'
      }
    },
    en: {
      title: 'Our',
      titleHighlight: 'Green Services',
      subtitle: 'Comprehensive sustainable solutions for all your delivery, logistics, and cleaning needs',
      services: {
        moving: {
          title: 'Moving Services',
          description: 'Eco-friendly residential and commercial moves with zero-emission vehicles'
        },
        logistics: {
          title: 'Logistics Solutions',
          description: 'Smart route optimization and real-time tracking for sustainable shipping'
        },
        food: {
          title: 'Food Delivery',
          description: 'Farm-to-table delivery with biodegradable packaging and electric bikes'
        },
        cleaning: {
          title: 'Cleaning Services',
          description: '100% eco-friendly cleaning solutions for homes, offices, and industries'
        }
      },
      features: {
        sameDay: 'Same-Day Delivery',
        sameDayDesc: 'Express service with zero emissions',
        tracking: '24/7 Tracking',
        trackingDesc: 'Real-time monitoring and updates',
        insured: '100% Insured',
        insuredDesc: 'Full protection for all shipments'
      }
    }
  };

  const t = translations[language];

  const services = [
    {
      icon: Home,
      title: t.services.moving.title,
      description: t.services.moving.description,
      color: 'from-emerald-500 to-teal-500',
      delay: 0.1,
    },
    {
      icon: MapPin,
      title: t.services.logistics.title,
      description: t.services.logistics.description,
      color: 'from-teal-500 to-cyan-500',
      delay: 0.2,
    },
    {
      icon: UtensilsCrossed,
      title: t.services.food.title,
      description: t.services.food.description,
      color: 'from-lime-500 to-emerald-500',
      delay: 0.3,
    },
    {
      icon: Sparkles,
      title: t.services.cleaning.title,
      description: t.services.cleaning.description,
      color: 'from-emerald-500 to-lime-500',
      delay: 0.4,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-20 bg-slate-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6" id="services">
            {t.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">{t.titleHighlight}</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative"
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative bg-slate-800 rounded-2xl p-8 h-full border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 overflow-hidden">
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Icon Container */}
                <motion.div
                  className={`relative w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-xl font-semibold text-white mb-4 text-center">
                  {service.title}
                </h3>
                
                <p className="text-slate-300 text-center leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Effect Indicator */}
                <motion.div
                  className="absolute bottom-4 left-1/2 w-0 h-1 bg-gradient-to-r from-emerald-400 to-lime-400 group-hover:w-16 transition-all duration-300"
                  style={{ transform: 'translateX(-50%)' }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Features */}
        <motion.div
          className="mt-16 grid sm:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500/20 rounded-full mb-4">
              <Package className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">{t.features.sameDay}</h4>
            <p className="text-slate-300">{t.features.sameDayDesc}</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-500/20 rounded-full mb-4">
              <Clock className="w-6 h-6 text-teal-400" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">{t.features.tracking}</h4>
            <p className="text-slate-300">{t.features.trackingDesc}</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-lime-500/20 rounded-full mb-4">
              <Shield className="w-6 h-6 text-lime-400" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">{t.features.insured}</h4>
            <p className="text-slate-300">{t.features.insuredDesc}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGrid;