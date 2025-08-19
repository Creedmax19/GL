import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Users, Target, Zap, CheckCircle, Star } from 'lucide-react';

interface AboutSectionProps {
  language: 'de' | 'en';
}

const AboutSection: React.FC<AboutSectionProps> = ({ language }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const translations = {
    de: {
      title: 'Über uns',
      subtitle: 'Ihr vertrauensvoller Partner für Umzug und Reinigung',
      description: 'Wir sind ein angesehener integrierter Umzugs- und Reinigungsdienstleister. Wir sind darauf spezialisiert, außergewöhnliche Lösungen zu liefern, die auf die einzigartigen Anforderungen unserer Kunden zugeschnitten sind. Unser unerschütterliches Engagement für Professionalität und Qualität gewährleistet eine nahtlose Erfahrung. Wir sind strategisch positioniert, um der wachsenden Nachfrage gerecht zu werden, indem wir umfassende Logistiklösungen mit unseren Premium-Reinigungsdiensten anbieten.',
      values: {
        excellence: {
          title: 'Exzellenz',
          description: 'Wir streben nach höchsten Standards in jedem Service, den wir anbieten'
        },
        sustainability: {
          title: 'Nachhaltigkeit',
          description: 'Umweltverantwortung steht im Mittelpunkt unserer Geschäftstätigkeit'
        },
        reliability: {
          title: 'Zuverlässigkeit',
          description: 'Unsere Kunden können sich auf pünktliche und professionelle Services verlassen'
        },
        innovation: {
          title: 'Innovation',
          description: 'Wir nutzen modernste Technologie für optimale Ergebnisse'
        }
      },
      stats: {
        experience: 'Jahre Erfahrung',
        customers: 'Zufriedene Kunden',
        projects: 'Abgeschlossene Projekte',
        rating: 'Kundenbewertung'
      },
      achievements: {
        certified: 'Zertifizierter Dienstleister',
        insured: 'Vollständig versichert',
        available: '24/7 Verfügbar',
        guarantee: '100% Zufriedenheitsgarantie'
      }
    },
    en: {
      title: 'About Us',
      subtitle: 'Your trusted partner for moving and cleaning services',
      description: 'We are a distinguished integrated moving and cleaning service provider. We are dedicated to delivering exceptional solutions tailored to our clients\' unique requirements. Our unwavering commitment to professionalism and quality ensures a seamless experience. We are strategically positioned to address the growing demand by offering comprehensive logistics solutions with our premium cleaning services.',
      values: {
        excellence: {
          title: 'Excellence',
          description: 'We strive for the highest standards in every service we provide'
        },
        sustainability: {
          title: 'Sustainability',
          description: 'Environmental responsibility is at the core of our operations'
        },
        reliability: {
          title: 'Reliability',
          description: 'Our customers can count on timely and professional services'
        },
        innovation: {
          title: 'Innovation',
          description: 'We leverage cutting-edge technology for optimal results'
        }
      },
      stats: {
        experience: 'Years of Experience',
        customers: 'Satisfied Customers',
        projects: 'Completed Projects',
        rating: 'Customer Rating'
      },
      achievements: {
        certified: 'Certified Provider',
        insured: 'Fully Insured',
        available: '24/7 Available',
        guarantee: '100% Satisfaction Guarantee'
      }
    }
  };

  const t = translations[language];

  const values = [
    {
      icon: Award,
      title: t.values.excellence.title,
      description: t.values.excellence.description,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Zap,
      title: t.values.sustainability.title,
      description: t.values.sustainability.description,
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: Target,
      title: t.values.reliability.title,
      description: t.values.reliability.description,
      color: 'from-lime-500 to-emerald-500',
    },
    {
      icon: Users,
      title: t.values.innovation.title,
      description: t.values.innovation.description,
      color: 'from-emerald-500 to-lime-500',
    },
  ];

  const stats = [
    { value: '15+', label: t.stats.experience },
    { value: '10K+', label: t.stats.customers },
    { value: '25K+', label: t.stats.projects },
    { value: '4.9/5', label: t.stats.rating },
  ];

  const achievements = [
    { text: t.achievements.certified, icon: CheckCircle },
    { text: t.achievements.insured, icon: CheckCircle },
    { text: t.achievements.available, icon: CheckCircle },
    { text: t.achievements.guarantee, icon: Star },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900" ref={ref} id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
              {t.title}
            </span>
          </h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto mb-8">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Main Description */}
        <motion.div
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 mb-16 border border-slate-700"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-lg text-slate-300 leading-relaxed text-center max-w-4xl mx-auto">
            {t.description}
          </p>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${value.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
              <p className="text-slate-300 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistics */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-4xl font-bold text-emerald-400 mb-2">{stat.value}</h3>
              <p className="text-slate-300">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.text}
              className="flex items-center justify-center p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/20 transition-all duration-300"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
            >
              <achievement.icon className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
              <span className="text-white font-medium text-center">{achievement.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;