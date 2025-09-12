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
          title: { de: 'Regelmäßige Grundreinigung', en: 'Regular Basic Cleaning' },
          description: {
            de: 'Grundreinigung von Wohnräumen inklusive Staubsaugen, Wischen und Oberflächenreinigung',
            en: 'Basic cleaning of living spaces including vacuuming, mopping, and surface cleaning'
          },
          price: '25-35€/h',
          features: [
            { de: 'Staubsaugen und Wischen', en: 'Vacuuming and mopping' },
            { de: 'Oberflächenreinigung', en: 'Surface cleaning' },
            { de: 'Abfallentsorgung', en: 'Waste disposal' },
            { de: 'Badezimmerreinigung', en: 'Bathroom cleaning' },
            { de: 'Küchenreinigung', en: 'Kitchen cleaning' }
          ]
        },
        {
          title: { de: 'Wochenendreinigung', en: 'Weekend Cleaning' },
          description: {
            de: 'Intensivere Reinigung für das Wochenende',
            en: 'More intensive cleaning for the weekend'
          },
          price: '30-40€/h',
          features: [
            { de: 'Grundreinigung inklusive', en: 'Includes basic cleaning' },
            { de: 'Fenster innen', en: 'Interior windows' },
            { de: 'Bodenpflege', en: 'Floor care' },
            { de: 'Staubwischen', en: 'Dusting' },
            { de: 'Möbelpflege', en: 'Furniture care' }
          ]
        }
      ]
    },
    {
      id: 'deep',
      title: { de: 'Grundreinigung', en: 'Deep Cleaning' },
      description: {
        de: 'Intensive Reinigung aller Bereiche',
        en: 'Intensive cleaning of all areas'
      },
      services: [
        {
          title: { de: 'Komplette Grundreinigung', en: 'Complete Deep Cleaning' },
          description: {
            de: 'Umfassende Reinigung aller Bereiche inkl. schwer zugänglicher Stellen',
            en: 'Comprehensive cleaning of all areas including hard-to-reach spots'
          },
          price: '35-45€/h',
          features: [
            { de: 'Reinigung hinter Möbeln', en: 'Cleaning behind furniture' },
            { de: 'Teppichgrundreinigung', en: 'Deep carpet cleaning' },
            { de: 'Fenster und Fensterbänke', en: 'Windows and window sills' },
            { de: 'Lampen und Leuchten', en: 'Lights and fixtures' },
            { de: 'Schrankinnenreinigung', en: 'Cabinet interior cleaning' }
          ]
        },
        {
          title: { de: 'Umzugsreinigung', en: 'Move-Out Cleaning' },
          description: {
            de: 'Gründliche Reinigung nach dem Auszug',
            en: 'Thorough cleaning after moving out'
          },
          price: 'ab 150€',
          features: [
            { de: 'Komplette Grundreinigung', en: 'Complete deep cleaning' },
            { de: 'Küchengeräte inkl. Backofen', en: 'Kitchen appliances including oven' },
            { de: 'Badezimmer-Desinfektion', en: 'Bathroom disinfection' },
            { de: 'Fenster innen', en: 'Interior windows' },
            { de: 'Wand- und Bodenpflege', en: 'Wall and floor care' }
          ]
        }
      ]
    }
  ];

  const certifications = [
    { name: { de: 'Zertifizierte Reinigungskräfte', en: 'Certified Cleaning Staff' }, icon: CheckCircle },
    { name: { de: 'Umweltfreundliche Produkte', en: 'Eco-Friendly Products' }, icon: Leaf },
    { name: { de: 'Flexible Termine', en: 'Flexible Scheduling' }, icon: Clock },
    { name: { de: 'Zufriedenheitsgarantie', en: 'Satisfaction Guaranteed' }, icon: Shield },
  ] as const;

  const toggleService = (index: number) => {
    setExpandedService(expandedService === index ? null : index);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-slate-100" id="cleaning">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500">
              {language === 'de' ? 'Unsere Reinigungsdienste' : 'Our Cleaning Services'}
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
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
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 hover:shadow-md'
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
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div 
                className="p-6 cursor-pointer"
                onClick={() => toggleService(index)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      {service.title[language]}
                    </h3>
                    <p className="text-slate-600 mt-1">
                      {service.description[language]}
                    </p>
                  </div>
                  <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ml-4">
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
                <div className="px-6 pb-6 pt-0 border-t border-slate-100">
                  <h4 className="font-semibold text-slate-700 mb-3">
                    {language === 'de' ? 'Enthaltene Leistungen:' : 'Included services:'}
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 mr-2 flex-shrink-0" />
                        <span className="text-slate-600">{feature[language]}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex justify-end">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsQuoteModalOpen(true);
                      }}
                      className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white px-6 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center shadow-md hover:shadow-lg"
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
          <h3 className="text-2xl font-bold text-slate-800 mb-8">
            {language === 'de' ? 'Warum uns vertrauen?' : 'Why Trust Us?'}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <cert.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <p className="font-medium text-slate-800">{cert.name[language]}</p>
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
