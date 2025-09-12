import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Shield, Leaf, Clock, ArrowRight } from 'lucide-react';
import QuoteModal from './QuoteModal';

interface ServiceFeature {
  de: string;
  en: string;
}

interface ServiceItem {
  title: {
    de: string;
    en: string;
  };
  description: {
    de: string;
    en: string;
  };
  price: string;
  features: ServiceFeature[];
}

interface ServiceCategory {
  id: string;
  title: {
    de: string;
    en: string;
  };
  description: {
    de: string;
    en: string;
  };
  services: ServiceItem[];
}

interface CleaningServicesProps {
  language: 'de' | 'en';
}

const CleaningServices: React.FC<CleaningServicesProps> = ({ language }) => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const serviceCategories: ServiceCategory[] = [
    {
      id: 'regular',
      title: {
        de: 'Regelmäßige Reinigung',
        en: 'Regular Cleaning'
      },
      description: {
        de: 'Umfassende Reinigung von Wohnräumen',
        en: 'Comprehensive cleaning of living spaces'
      },
      services: [
        {
          title: { de: 'Regelmäßige Reinigung', en: 'Regular Cleaning' },
          description: {
            de: 'Regelmäßige Reinigung von Wohnräumen, einschließlich Staubsaugen, Wischen, Staubwischen und Oberflächenreinigung',
            en: 'Regular cleaning of living spaces, including vacuuming, mopping, dusting, and surface cleaning'
          },
          price: '25-35€/h',
          features: [
            { de: 'Staubsaugen und Wischen', en: 'Vacuuming and mopping' },
            { de: 'Staubwischen von Oberflächen', en: 'Dusting surfaces' },
            { de: 'Oberflächenreinigung', en: 'Surface cleaning' },
            { de: 'Abfallentsorgung', en: 'Waste disposal' },
            { de: 'Badezimmer- und Küchenreinigung', en: 'Bathroom and kitchen cleaning' }
          ]
        },
        {
          title: { de: 'Grundreinigung', en: 'Deep Cleaning' },
          description: {
            de: 'Intensive Reinigung aller Bereiche, einschließlich schwer erreichbarer Stellen',
            en: 'Intensive cleaning of all areas, including hard-to-reach spots'
          },
          price: '35-45€/h',
          features: [
            { de: 'Reinigung hinter Möbeln', en: 'Cleaning behind furniture' },
            { de: 'Fenster und Fensterbänke', en: 'Windows and window sills' },
            { de: 'Teppich- und Polsterreinigung', en: 'Carpet and upholstery cleaning' },
            { de: 'Bodenpflege', en: 'Floor care' },
            { de: 'Küchen- und Badezimmerdesinfektion', en: 'Kitchen and bathroom disinfection' }
          ]
        }
      ]
    },
    {
      id: 'commercial',
      title: { 
        de: 'Gewerblicher Reinigungsservice', 
        en: 'Commercial Cleaning Service' 
      },
      description: {
        de: 'Professionelle Reinigungslösungen für Unternehmen',
        en: 'Professional cleaning solutions for businesses'
      },
      services: [
        {
          title: { de: 'Büroreinigung', en: 'Office Cleaning' },
          description: {
            de: 'Regelmäßige Reinigung von Büros und Arbeitsbereichen',
            en: 'Regular cleaning of offices and workspaces'
          },
          price: '30-45€/h',
          features: [
            { de: 'Staubwischen und -saugen', en: 'Dusting and vacuuming' },
            { de: 'Bodenreinigung', en: 'Floor cleaning' },
            { de: 'Müllentsorgung', en: 'Waste disposal' },
            { de: 'Oberflächenreinigung', en: 'Surface cleaning' },
            { de: 'Sanitärbereichsreinigung', en: 'Restroom cleaning' }
          ]
        },
        {
          title: { de: 'Industriereinigung', en: 'Industrial Cleaning' },
          description: {
            de: 'Reinigung von Industrieanlagen und Produktionsstätten',
            en: 'Cleaning of industrial facilities and production sites'
          },
          price: '2,50-5€/m²',
          features: [
            { de: 'Maschinenreinigung', en: 'Machine cleaning' },
            { de: 'Boden- und Wandreinigung', en: 'Floor and wall cleaning' },
            { de: 'Fensterreinigung', en: 'Window cleaning' },
            { de: 'Entsorgung von Industrieabfällen', en: 'Industrial waste disposal' },
            { de: 'Hygienereinigung', en: 'Hygienic cleaning' }
          ]
        }
      ]
    }
  ];

  const certifications = [
    { 
      name: { 
        de: 'Zertifizierte Reinigungskräfte', 
        en: 'Certified Cleaning Staff' 
      }, 
      icon: CheckCircle 
    },
    { 
      name: { 
        de: 'Umweltfreundliche Reinigungsmittel', 
        en: 'Eco-Friendly Cleaning Products' 
      }, 
      icon: Leaf 
    },
    { 
      name: { 
        de: 'Flexible Terminvereinbarung', 
        en: 'Flexible Scheduling' 
      }, 
      icon: Clock 
    },
    { 
      name: { 
        de: 'Zufriedenheitsgarantie', 
        en: 'Satisfaction Guarantee' 
      }, 
      icon: Shield 
    },
  ] as const;

  const toggleService = (index: number) => {
    setExpandedService(expandedService === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900" id="cleaning">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
              {language === 'de' ? 'Unsere Reinigungsdienste' : 'Our Cleaning Services'}
            </span>
          </h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            {language === 'de' 
              ? 'Hochwertige Reinigungslösungen für jeden Bedarf' 
              : 'High-quality cleaning solutions for every need'}
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {serviceCategories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(index);
                setExpandedService(null);
              }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === index
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-800/50 text-slate-200 hover:bg-slate-800/70 hover:shadow-soft border border-slate-700/50'
              }`}
            >
              {category.title[language]}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 mb-20">
          {serviceCategories[activeCategory]?.services.map((service, index) => (
            <motion.div 
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-700/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div 
                className="p-6 cursor-pointer hover:bg-slate-700/30 rounded-xl transition-colors duration-300"
                onClick={() => toggleService(index)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {service.title[language]}
                    </h3>
                    <p className="text-slate-300 mt-1">
                      {service.description[language]}
                    </p>
                  </div>
                  <div className="bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ml-4 border border-emerald-500/30">
                    {service.price}
                  </div>
                </div>
              </div>
              
              {/* Collapsible content */}
              <motion.div
                className="overflow-hidden"
                initial={false}
                animate={{ 
                  height: expandedService === index ? 'auto' : 0,
                  opacity: expandedService === index ? 1 : 0.8
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="px-6 pb-6 pt-0 border-t border-slate-700/50">
                  <h4 className="font-semibold text-slate-200 mb-3">
                    {language === 'de' ? 'Enthaltene Leistungen:' : 'Included services:'}
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 mr-2 flex-shrink-0" />
                        <span className="text-slate-300">{feature[language]}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex justify-end">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsQuoteModalOpen(true);
                      }}
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-6 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center shadow-md hover:shadow-lg"
                    >
                      {language === 'de' ? 'Anfrage senden' : 'Request a Quote'}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-white mb-8">
            {language === 'de' ? 'Warum uns vertrauen?' : 'Why Trust Us?'}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div 
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 mx-auto border border-emerald-500/20">
                  <cert.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <p className="font-medium text-slate-200">{cert.name[language]}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      
      <QuoteModal 
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        language={language}
        serviceType={serviceCategories[activeCategory]?.title[language] || ''}
      />
    </section>
  );
};

export default CleaningServices;
