import React from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, FileText, Clock3, Truck, ShieldCheck, Briefcase, Utensils } from 'lucide-react';

interface DeliveryServicesProps {
  language: 'de' | 'en';
}

const DeliveryServices: React.FC<DeliveryServicesProps> = ({ language }) => {
  const services = [
    {
      icon: Package,
      title: language === 'de' ? 'Standard-Paketservice' : 'Standard Package Service',
      description: language === 'de' 
        ? 'Zuverlässige Lieferung von Paketen innerhalb von 2-5 Werktagen. Kostengünstige Option für den regelmäßigen Versand.'
        : 'Reliable delivery of packages within 2-5 business days. Cost-effective option for regular shipping.'
    },
    {
      icon: Clock,
      title: language === 'de' ? 'Express-Kurierdienst' : 'Express Courier Service',
      description: language === 'de'
        ? 'Schnelle Lieferung noch am selben Tag oder innerhalb von 24 Stunden für dringende Sendungen.'
        : 'Fast delivery on the same day or within 24 hours for urgent shipments.'
    },
    {
      icon: FileText,
      title: language === 'de' ? 'Dokumenten- und Briefzustellung' : 'Document and Letter Delivery',
      description: language === 'de'
        ? 'Sichere und vertrauliche Zustellung wichtiger Dokumente und Briefe für Unternehmen und Privatpersonen.'
        : 'Secure and confidential delivery of important documents and letters for businesses and individuals.'
    },
    {
      icon: Clock3,
      title: language === 'de' ? 'Zustellung am selben Tag' : 'Same-Day Delivery',
      description: language === 'de'
        ? 'Garantierte Zustellung noch am selben Tag für dringende Sendungen wie Medikamente oder Geschäftsunterlagen.'
        : 'Guaranteed delivery on the same day for urgent shipments like medications or business documents.'
    },
    {
      icon: Truck,
      title: language === 'de' ? 'Abholung und Zustellung' : 'Pickup and Delivery',
      description: language === 'de' 
        ? 'Bequeme Abholung Ihrer Sendungen direkt an der gewünschten Adresse und zuverlässige Zustellung an den Empfänger.'
        : 'Convenient pickup of your shipments directly at the desired address and reliable delivery to the recipient.'
    },
    {
      icon: ShieldCheck,
      title: language === 'de' ? 'Spezialtransport' : 'Special Transport',
      description: language === 'de'
        ? 'Professioneller Transport von empfindlichen, sperrigen oder wertvollen Gütern mit spezieller Behandlung.'
        : 'Professional transport of sensitive, bulky, or valuable goods with special handling.'
    },
    {
      icon: Briefcase,
      title: language === 'de' ? 'Kurierdienste für Geschäftskunden' : 'Courier Services for Business Clients',
      description: language === 'de'
        ? 'Maßgeschneiderte Logistiklösungen für Unternehmen mit regelmäßigem oder umfangreichem Versandbedarf.'
        : 'Customized logistics solutions for businesses with regular or extensive shipping needs.'
    },
    {
      icon: Utensils,
      title: language === 'de' ? 'Essenslieferung' : 'Food Delivery',
      description: language === 'de'
        ? 'Schnelle und zuverlässige Essenslieferung von Restaurants und Catering-Services direkt zu Ihnen nach Hause oder ins Büro.'
        : 'Fast and reliable food delivery from restaurants and catering services directly to your home or office.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900" id="delivery-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">
              {language === 'de' ? 'Unsere Zustelldienste' : 'Our Delivery Services'}
            </span>
          </h2>
          <p className="text-xl text-amber-100 max-w-3xl mx-auto">
            {language === 'de' 
              ? 'Schnelle und zuverlässige Zustellung von Paketen, Dokumenten und mehr – genau dann, wenn Sie es brauchen.'
              : 'Fast and reliable delivery of packages, documents, and more – exactly when you need it.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-amber-500/30 transition-all duration-300 h-full flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4 border border-amber-500/20">
                <service.icon className="w-6 h-6 text-amber-400" />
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

export default DeliveryServices;
