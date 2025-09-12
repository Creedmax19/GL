import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Package, Globe, Clock, Truck, BarChart3, MapPin } from 'lucide-react';

interface LogisticsSolutionsProps {
  language: 'de' | 'en';
}

const LogisticsSolutions: React.FC<LogisticsSolutionsProps> = ({ language }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeTab, setActiveTab] = useState(0);

  const translations = {
    de: {
      title: 'Logistiklösungen',
      subtitle: 'Erweiterte Liefersysteme mit KI-Routing und Echtzeitoptimierung',
      solutions: {
        courier: {
          title: 'Kurierdienste',
          description: 'Professionelle Paketbearbeitung mit 3D-Tracking und Gewichtsoptimierung',
          features: [
            'Echtzeit-3D-Paketvisualisierung',
            'Automatische Gewichtsberechnung',
            'Zielkartierung',
            'Express-Lieferoptionen'
          ]
        },
        domestic: {
          title: 'Deutschlandweite Lieferung',
          description: 'Nationales Versandnetzwerk mit umfassendem Tracking und Kundensupport',
          features: [
            'Deutschlandweite Abdeckung',
            'Mehrsprachiger Support',
            'Währungsumrechnung',
            'Regionale Partnerschaften'
          ]
        },
        sameDay: {
          title: 'Lieferung am selben Tag',
          description: 'Ultraschnelle lokale Lieferung mit Live-Tracking und 30-Minuten-Fenstern',
          features: [
            '30-Minuten-Lieferfenster',
            'Live-GPS-Tracking',
            'Prioritäts-Routing',
            'Notfall-Lieferoptionen'
          ]
        }
      },
      stats: {
        cities: 'Bediente Städte',
        deliveries: 'Tägliche Lieferungen',
        avgTime: 'Durchschnittliche Lieferzeit',
        satisfaction: 'Kundenzufriedenheit'
      },
      tracking: {
        title: 'Live-Tracking',
        active: 'Aktiv',
        packageId: 'Paket-ID',
        status: 'Status',
        inTransit: 'Unterwegs',
        eta: 'Ankunftszeit'
      }
    },
    en: {
      title: 'Logistics Solutions',
      subtitle: 'Advanced delivery systems powered by AI routing and real-time optimization',
      solutions: {
        courier: {
          title: 'Courier Services',
          description: 'Professional package handling with 3D tracking and weight optimization',
          features: [
            'Real-time 3D package visualization',
            'Automated weight calculation',
            'Destination mapping',
            'Express delivery options'
          ]
        },
        domestic: {
          title: 'Domestic Delivery',
          description: 'National shipping network with comprehensive tracking and customer support',
          features: [
            'Germany-wide coverage',
            'Multi-language support',
            'Currency conversion',
            'Regional partnerships'
          ]
        },
        sameDay: {
          title: 'Same-Day Delivery',
          description: 'Ultra-fast local delivery with live tracking and 30-minute windows',
          features: [
            '30-minute delivery windows',
            'Live GPS tracking',
            'Priority routing',
            'Emergency delivery options'
          ]
        }
      },
      stats: {
        cities: 'Cities Served',
        deliveries: 'Daily Deliveries',
        avgTime: 'Average Delivery Time',
        satisfaction: 'Customer Satisfaction'
      },
      tracking: {
        title: 'Live Tracking',
        active: 'Active',
        packageId: 'Package ID',
        status: 'Status',
        inTransit: 'In Transit',
        eta: 'ETA'
      }
    }
  };

  const t = translations[language];

  const solutions = [
    {
      id: 'cleaning',
      title: language === 'de' ? 'Reinigungsdienste' : 'Cleaning Services',
      icon: Package,
      description: language === 'de' 
        ? 'Professionelle Reinigungsdienste mit sichtbaren Ergebnissen' 
        : 'Professional cleaning services with visible results',
      features: [
        language === 'de' ? 'Vorher/Nachher-Vergleich' : 'Before/After comparison',
        language === 'de' ? 'Tiefenreinigung' : 'Deep cleaning',
        language === 'de' ? 'Umweltfreundliche Produkte' : 'Eco-friendly products',
        language === 'de' ? 'Zufriedenheitsgarantie' : 'Satisfaction guarantee'
      ],
      color: 'blue',
      hasImageComparison: true
    },
    {
      id: 'courier',
      title: t.solutions.courier.title,
      icon: Package,
      description: t.solutions.courier.description,
      features: t.solutions.courier.features,
      color: 'emerald',
      hasImageComparison: true,
      beforeImage: '/images/L1.jpg',
      afterImage: '/images/L2.jpg',
      beforeAlt: language === 'de' ? 'Vor der Zustellung' : 'Before delivery',
      afterAlt: language === 'de' ? 'Nach der Zustellung' : 'After delivery'
    },
    {
      id: 'domestic',
      title: t.solutions.domestic.title,
      icon: Globe,
      description: t.solutions.domestic.description,
      features: t.solutions.domestic.features,
      color: 'teal',
      hasImageComparison: false,
      singleImage: '/images/d2.jpg',
      singleImageAlt: language === 'de' ? 'Deutschlandweite Zustellung' : 'Domestic Delivery',
    },
    {
      id: 'same-day',
      title: t.solutions.sameDay.title,
      icon: Clock,
      description: t.solutions.sameDay.description,
      features: t.solutions.sameDay.features,
      color: 'lime',
      hasImageComparison: false,
      singleImage: '/images/d3.jpg',
      singleImageAlt: language === 'de' ? 'Express-Zustellung' : 'Same-day Delivery',
    },
  ];

  const stats = [
    { label: t.stats.cities, value: '45+', icon: Globe },
    { label: t.stats.deliveries, value: '15K+', icon: Package },
    { label: t.stats.avgTime, value: '2.3std', icon: Clock },
    { label: t.stats.satisfaction, value: '98.7%', icon: BarChart3 },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" ref={ref} id="logistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              {t.title}
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Interactive Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {solutions.map((solution, index) => (
              <motion.button
                key={solution.id}
                className={`relative px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === index
                    ? 'text-white bg-gradient-to-r from-emerald-500 to-teal-500'
                    : 'text-slate-300 bg-slate-800 hover:bg-slate-700'
                }`}
                onClick={() => setActiveTab(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <solution.icon className="w-5 h-5 inline-block mr-2" />
                {solution.title}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700"
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-${solutions[activeTab].color}-500 to-${solutions[activeTab].color}-600 mb-6`}>
                  {React.createElement(solutions[activeTab].icon, { className: "w-8 h-8 text-white" })} 
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {solutions[activeTab].title}
                  </h3>
                  
                  <p className="text-slate-300 mb-6 text-lg">
                    {solutions[activeTab].description}
                  </p>

                  <ul className="space-y-3">
                    {solutions[activeTab].features.map((feature, index) => (
                      <motion.li
                        key={index}
                        className="flex items-center text-slate-300"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className={`w-2 h-2 rounded-full bg-${solutions[activeTab].color}-400 mr-3`}></div>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="relative">
                  {solutions[activeTab].hasImageComparison ? (
                    <div className="relative h-80 w-full overflow-hidden rounded-xl">
                      {/* Before Image (Full Width) */}
                      <div className="absolute inset-0 w-full h-full">
                        <img 
                          src={solutions[activeTab].afterImage || "/images/p5.jpg"} 
                          alt={solutions[activeTab].afterAlt || (language === 'de' ? 'Nach der Reinigung' : 'After cleaning')} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* After Image (Clipped) */}
                      <div 
                        className="absolute inset-0 overflow-hidden"
                        style={{ width: '50%' }}
                      >
                        <img 
                          src={solutions[activeTab].beforeImage || "/images/p6.jpg"} 
                          alt={solutions[activeTab].beforeAlt || (language === 'de' ? 'Vor der Reinigung' : 'Before cleaning')} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Slider Handle */}
                      <div 
                        className="absolute top-0 bottom-0 w-1 bg-white/50 cursor-ew-resize z-10"
                        style={{ left: '50%' }}
                      >
                        <div className="absolute -left-2 -top-2 -bottom-2 w-5 bg-white rounded-full flex items-center justify-center shadow-lg">
                          <div className="w-1 h-10 bg-slate-400"></div>
                        </div>
                      </div>
                    </div>
                  ) : solutions[activeTab].singleImage ? (
                    <div className="relative h-80 w-full overflow-hidden rounded-xl">
                      <img 
                        src={solutions[activeTab].singleImage} 
                        alt={solutions[activeTab].singleImageAlt || ''} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-slate-900 rounded-xl p-6 border border-slate-600">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-white font-semibold">{t.tracking.title}</h4>
                        <div className="flex items-center text-emerald-400">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                          {t.tracking.active}
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">{t.tracking.packageId}</span>
                          <span className="text-white font-mono">#GRN-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">{t.tracking.status}</span>
                          <span className="text-emerald-400">{t.tracking.inTransit}</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">{t.tracking.eta}</span>
                          <span className="text-white">2.5 {language === 'de' ? 'Stunden' : 'hours'}</span>
                        </div>
                        
                        <div className="w-full bg-slate-700 rounded-full h-2 mt-4">
                          <motion.div
                            className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full"
                            initial={{ width: '0%' }}
                            animate={{ width: '65%' }}
                            transition={{ duration: 2, delay: 0.5 }}
                          ></motion.div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Statistics */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full mb-4 group-hover:from-emerald-500/30 group-hover:to-teal-500/30 transition-all duration-300">
                <stat.icon className="w-8 h-8 text-emerald-400" />
              </div>
              <h4 className="text-3xl font-bold text-white mb-2">{stat.value}</h4>
              <p className="text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LogisticsSolutions;