import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Train, Warehouse, FileText, Box, AlertTriangle, Package, BarChart2 } from 'lucide-react';

interface MovingServicesProps {
  language: 'de' | 'en';
}

const MovingServices: React.FC<MovingServicesProps> = ({ language }) => {
  const services = [
    {
      icon: Truck,
      title: language === 'de' ? 'Straßentransport' : 'Road Transport',
      description: language === 'de' 
        ? 'Zuverlässiger Transport von Gütern aller Art mit LKWs und Transportern für nationale Lieferungen.'
        : 'Reliable transport of all types of goods with trucks and vans for national deliveries.'
    },
    {
      icon: Train,
      title: language === 'de' ? 'Schienentransport' : 'Rail Transport',
      description: language === 'de'
        ? 'Kostengünstige und umweltfreundliche Transportlösung für schwere oder sperrige Güter über weite Strecken.'
        : 'Cost-effective and environmentally friendly transport solution for heavy or bulky goods over long distances.'
    },
    {
      icon: Warehouse,
      title: language === 'de' ? 'Lagerlogistik' : 'Warehouse Logistics',
      description: language === 'de'
        ? 'Professionelle Lagerhaltung, Bestandsverwaltung und Kommissionierung Ihrer Waren.'
        : 'Professional storage, inventory management, and order picking of your goods.'
    },
    {
      icon: FileText,
      title: language === 'de' ? 'Zollabfertigung' : 'Customs Clearance',
      description: language === 'de'
        ? 'Sichere und schnelle Abwicklung aller Zollformalitäten für internationale Transporte.'
        : 'Secure and fast handling of all customs formalities for international transport.'
    },
    {
      icon: Box,
      title: language === 'de' ? 'Projektgut' : 'Project Cargo',
      description: language === 'de'
        ? 'Spezialisierter Transport für große, schwere oder empfindliche Güter für besondere Projekte.'
        : 'Specialized transport for large, heavy, or sensitive goods for special projects.'
    },
    {
      icon: AlertTriangle,
      title: language === 'de' ? 'Gefahrguttransport' : 'Hazardous Goods Transport',
      description: language === 'de'
        ? 'Zertifizierter Transport von Gefahrgut unter Einhaltung aller Sicherheitsvorschriften.'
        : 'Certified transport of dangerous goods in compliance with all safety regulations.'
    },
    {
      icon: Package,
      title: language === 'de' ? 'Multimodale Logistik' : 'Multimodal Logistics',
      description: language === 'de'
        ? 'Kombinierte Transportlösungen über Straße, Schiene und See für maximale Effizienz.'
        : 'Combined transport solutions via road, rail, and sea for maximum efficiency.'
    },
    {
      icon: BarChart2,
      title: language === 'de' ? 'Verteilung & Supply Chain Management' : 'Distribution & Supply Chain Management',
      description: language === 'de'
        ? 'Optimierung Ihrer gesamten Lieferkette für eine effiziente Warenverteilung.'
        : 'Optimization of your entire supply chain for efficient goods distribution.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900" id="moving-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
              {language === 'de' ? 'Unsere Umzugsservices' : 'Our Moving Services'}
            </span>
          </h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            {language === 'de' 
              ? 'Zuverlässige Verpackungs-, Lade-, Transport- und Auspackdienste für Privat- und Geschäftskunden'
              : 'Reliable packing, loading, transportation, and unpacking services for private and business customers'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300 h-full flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 border border-emerald-500/20">
                <service.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-slate-300 flex-grow">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovingServices;
