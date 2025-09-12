import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Package, UtensilsCrossed, Sparkles, Home, MapPin, Clock, Shield } from 'lucide-react';
import QuoteModal from './QuoteModal';

interface ServicesGridProps {
  language: 'de' | 'en';
}

const ServicesGrid: React.FC<ServicesGridProps> = ({ language }) => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [inViewRef, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const containerRef = React.useRef<HTMLDivElement>(null);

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
          title: 'Zustelldienste',
          description: 'In Anerkennung der entscheidenden Bedeutung pünktlicher Lieferungen umfassen unsere Logistikdienstleistungen: Kurierdienste, Essenslieferungen und mehr.'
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
          title: 'Delivery Services',
          description: 'Recognizing the crucial importance of timely deliveries, our logistics services include: courier services, food delivery services, and more.'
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
      type: 'moving'
    },
    {
      icon: MapPin,
      title: t.services.logistics.title,
      description: t.services.logistics.description,
      color: 'from-teal-500 to-cyan-500',
      delay: 0.2,
      type: 'logistics'
    },
    {
      icon: UtensilsCrossed,
      title: t.services.food.title,
      description: t.services.food.description,
      color: 'from-lime-500 to-emerald-500',
      delay: 0.3,
      type: 'food'
    },
    {
      icon: Sparkles,
      title: t.services.cleaning.title,
      description: t.services.cleaning.description,
      color: 'from-emerald-500 to-lime-500',
      delay: 0.4,
      type: 'cleaning'
    },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
              {t.title} {t.titleHighlight}
            </span>
          </h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div ref={inViewRef}>
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="group relative bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300"
                variants={itemVariants}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.3 
                }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-gradient-to-r ${service.color}`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-slate-300 mb-4">{service.description}</p>
                <button 
                  className="w-full py-2 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-teal-500 hover:to-emerald-500 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
                  onClick={() => {
                    setSelectedService(service.type);
                    setIsQuoteModalOpen(true);
                  }}
                >
                  {language === 'de' ? 'Angebot anfordern' : 'Get Quote'}
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Additional Features */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300 text-center">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 mx-auto border border-emerald-500/20">
              <Clock className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">{t.features.sameDay}</h4>
            <p className="text-slate-300">{t.features.sameDayDesc}</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300 text-center">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 mx-auto border border-emerald-500/20">
              <MapPin className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">{t.features.tracking}</h4>
            <p className="text-slate-300">{t.features.trackingDesc}</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300 text-center">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 mx-auto border border-emerald-500/20">
              <Shield className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">{t.features.insured}</h4>
            <p className="text-slate-300">{t.features.insuredDesc}</p>
          </div>
        </motion.div>
      </div>
      
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)}
        language={language}
        serviceType={selectedService}
      />
    </section>
  );
};

export default ServicesGrid;