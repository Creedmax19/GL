import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Building, Home, Factory, Zap, Sparkles, Shield, CheckCircle, ArrowRight } from 'lucide-react';

interface CleaningServicesProps {
  language: 'de' | 'en';
}

const CleaningServices: React.FC<CleaningServicesProps> = ({ language }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeService, setActiveService] = useState(0);
  const [beforeAfter, setBeforeAfter] = useState(false);

  const translations = {
    de: {
      title: 'Reinigungsdienste',
      subtitle: '100% umweltfreundliche Reinigungslösungen, die Ihren Raum und die Umwelt schützen',
      services: {
        office: {
          title: 'Büroreinigung',
          description: 'Professionelle Arbeitsplatz-Desinfektion mit umweltfreundlichen Produkten',
          features: [
            'Schreibtisch- und Oberflächendesinfektion',
            'Bodenreinigung',
            'Luftreinigungssysteme',
            'Abfallmanagement'
          ],
          beforeImage: 'Unordentlicher Schreibtisch mit verstreuten Papieren',
          afterImage: 'Makelloser organisierter Arbeitsplatz'
        },
        residential: {
          title: 'Haushaltsreinigung',
          description: 'Komplette Hausreinigung mit natürlichen, ungiftigen Lösungen',
          features: [
            'Fensterreinigungsservice',
            'Küchen-Tiefenreinigung',
            'Badezimmer-Desinfektion',
            'Teppich- und Polsterpflege'
          ],
          beforeImage: 'Unaufgeräumter Wohnbereich',
          afterImage: 'Makelloses, organisiertes Zuhause'
        },
        industrial: {
          title: 'Industriereinigung',
          description: 'Schwerlast-Reinigung für Fertigungs- und Industrieanlagen',
          features: [
            'Maschinen-Tiefenreinigung',
            'Sicherheitskonformitäts-Reinigung',
            'Chemische Verschüttungsreinigung',
            'Hochdruckreinigungsdienste'
          ],
          beforeImage: 'Industrieausrüstung mit Schmutz bedeckt',
          afterImage: 'Saubere, gewartete Maschinen'
        }
      },
      results: 'Ergebnisse',
      showBefore: 'Vorher zeigen',
      showAfter: 'Nachher zeigen',
      beforeCleaning: 'Vor der Reinigung',
      afterCleaning: 'Nach der Reinigung',
      certifications: {
        greenSeal: 'Green Seal Zertifiziert',
        epa: 'EPA-zugelassene Produkte',
        osha: 'OSHA-konform',
        bcorp: 'B Corp Zertifiziert'
      }
    },
    en: {
      title: 'Cleaning Services',
      subtitle: '100% eco-friendly cleaning solutions that protect your space and the environment',
      services: {
        office: {
          title: 'Office Cleaning',
          description: 'Professional workspace sanitization with eco-friendly products',
          features: [
            'Desk and surface sanitization',
            'Floor deep cleaning',
            'Air purification systems',
            'Waste management'
          ],
          beforeImage: 'Messy desk with papers scattered',
          afterImage: 'Pristine organized workspace'
        },
        residential: {
          title: 'Residential Cleaning',
          description: 'Complete home cleaning with natural, non-toxic solutions',
          features: [
            'Window sparkling service',
            'Kitchen deep clean',
            'Bathroom sanitization',
            'Carpet and upholstery care'
          ],
          beforeImage: 'Cluttered living space',
          afterImage: 'Spotless, organized home'
        },
        industrial: {
          title: 'Industrial Cleaning',
          description: 'Heavy-duty cleaning for manufacturing and industrial facilities',
          features: [
            'Machinery deep cleaning',
            'Safety compliance cleaning',
            'Chemical spill cleanup',
            'Pressure washing services'
          ],
          beforeImage: 'Industrial equipment covered in grime',
          afterImage: 'Clean, maintained machinery'
        }
      },
      results: 'Results',
      showBefore: 'Show Before',
      showAfter: 'Show After',
      beforeCleaning: 'Before Cleaning',
      afterCleaning: 'After Cleaning',
      certifications: {
        greenSeal: 'Green Seal Certified',
        epa: 'EPA Approved Products',
        osha: 'OSHA Compliant',
        bcorp: 'B Corp Certified'
      }
    }
  };

  const t = translations[language];

  const services = [
    {
      icon: Building,
      title: t.services.office.title,
      description: t.services.office.description,
      features: t.services.office.features,
      color: 'emerald',
      beforeImage: 'https://images.pexels.com/photos/4099467/pexels-photo-4099467.jpeg?auto=compress&cs=tinysrgb&w=800',
      afterImage: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Home,
      title: t.services.residential.title,
      description: t.services.residential.description,
      features: t.services.residential.features,
      color: 'teal',
      beforeImage: 'https://images.pexels.com/photos/4099468/pexels-photo-4099468.jpeg?auto=compress&cs=tinysrgb&w=800',
      afterImage: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Factory,
      title: t.services.industrial.title,
      description: t.services.industrial.description,
      features: t.services.industrial.features,
      color: 'lime',
      beforeImage: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=800',
      afterImage: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const certifications = [
    { name: t.certifications.greenSeal, icon: CheckCircle },
    { name: t.certifications.epa, icon: Shield },
    { name: t.certifications.osha, icon: Sparkles },
    { name: t.certifications.bcorp, icon: Zap },
  ];

  return (
    <section className="py-20 bg-slate-800" ref={ref} id="cleaning">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">
              {t.title}
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Service Selector */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                activeService === index
                  ? 'bg-gradient-to-br from-emerald-500/20 to-lime-500/20 border-2 border-emerald-500/50'
                  : 'bg-slate-700 border border-slate-600 hover:border-slate-500'
              }`}
              onClick={() => setActiveService(index)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
                activeService === index
                  ? `bg-gradient-to-br from-${service.color}-500 to-${service.color}-600`
                  : 'bg-slate-600'
              }`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-slate-300 text-sm">{service.description}</p>
              
              {activeService === index && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute top-4 right-4"
                >
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Before/After Comparison */}
        <motion.div
          className="bg-slate-900 rounded-2xl p-8 mb-12 border border-slate-700"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/2">
              <h3 className="text-2xl font-bold text-white mb-4">
                {services[activeService].title} {t.results}
              </h3>
              
              <ul className="space-y-3 mb-6">
                {services[activeService].features.map((feature, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center text-slate-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Sparkles className="w-4 h-4 text-lime-400 mr-3" />
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <button
                onClick={() => setBeforeAfter(!beforeAfter)}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-lime-500 to-emerald-500 text-white font-semibold rounded-full hover:from-lime-400 hover:to-emerald-400 transition-all duration-300"
              >
                {beforeAfter ? t.showBefore : t.showAfter}
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>

            <div className="lg:w-1/2 relative">
              {/* Before/After Image Container */}
              <div className="relative bg-slate-700 rounded-xl overflow-hidden h-64">
                <motion.div
                  key={beforeAfter ? 'after' : 'before'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-full h-full"
                >
                  <img
                    src={beforeAfter ? services[activeService].afterImage : services[activeService].beforeImage}
                    alt={beforeAfter ? t.afterCleaning : t.beforeCleaning}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay with label */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <h4 className={`text-lg font-semibold ${
                      beforeAfter ? 'text-emerald-400' : 'text-slate-300'
                    }`}>
                      {beforeAfter ? t.afterCleaning : t.beforeCleaning}
                    </h4>
                  </div>
                </motion.div>

                {/* UV Light Animation for Disinfection */}
                {beforeAfter && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/20 to-transparent"
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      repeatDelay: 3,
                      ease: "easeInOut" 
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              className="flex items-center justify-center p-4 bg-slate-700 rounded-xl border border-slate-600 hover:border-emerald-500/50 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <cert.icon className="w-6 h-6 text-emerald-400 mr-3" />
              <span className="text-white font-medium">{cert.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CleaningServices;