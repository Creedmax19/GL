import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Leaf,
  MessageCircle, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Award,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface FooterProps {
  language: 'de' | 'en';
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [email, setEmail] = useState('');

  const translations = {
    de: {
      company: 'GL GRÜNE LOGISTIK UND REINIGUNGSDIENSTE',
      description: 'Revolutionäre nachhaltige Logistiklösungen, angetrieben von unserem Engagement für Umweltverantwortung und modernste Technologie.',
      address: 'North Rhine Westphalia Dusseldorf',
      phone: '+49 176 43610305',
      email: 'deg@gl-logistik-reinigung.de',
      openingHours: {
        title: 'Öffnungszeiten',
        weekdays: 'Montag bis Freitag: 8:00 - 18:00 Uhr',
        saturday: 'Samstag: 9:00 - 16:00 Uhr',
        sunday: 'Sonntag: Geschlossen'
      },
      newsletter: {
        title: 'Bleiben Sie auf dem Laufenden über',
        titleHighlight: 'Grüne Innovation',
        subtitle: 'Erhalten Sie die neuesten Nachhaltigkeitseinblicke, Lieferupdates und umweltfreundliche Tipps',
        placeholder: 'Geben Sie Ihre E-Mail ein',
        subscribe: 'Abonnieren'
      },
      links: {
        services: {
          title: 'Dienstleistungen',
          items: [
            { name: 'Umzugsdienste', href: '#moving' },
            { name: 'Logistiklösungen', href: '#logistics' },
            { name: 'Essenslieferung', href: '#food' },
            { name: 'Reinigungsdienste', href: '#cleaning' }
          ]
        },
        company: {
          title: 'Unternehmen',
          items: [
            { name: 'Über uns', href: '#about' },
            { name: 'Unsere Mission', href: '#mission' },
            { name: 'Karriere', href: '#careers' },
            { name: 'Presse', href: '#press' }
          ]
        },
        support: {
          title: 'Support',
          items: [
            { name: 'Hilfe-Center', href: '#help' },
            { name: 'Kontakt', href: '#contact' },
            { name: 'Paket verfolgen', href: '#track' },
            { name: 'Servicegebiete', href: '#areas' }
          ]
        },
        legal: {
          title: 'Rechtliches',
          items: [
            { name: 'Datenschutz', href: '#privacy' },
            { name: 'AGB', href: '#terms' },
            { name: 'Cookie-Richtlinie', href: '#cookies' },
            { name: 'Nachhaltigkeitsbericht', href: '#sustainability' }
          ]
        }
      },
      certifications: [
        { name: 'Zertifizierte B Corp', description: 'Verifizierte soziale und ökologische Leistung' },
        { name: 'Klimaneutral', description: 'Zertifizierte Netto-Null-Kohlenstoffemissionen' },
        { name: 'Grünes Unternehmen', description: 'Zertifizierte nachhaltige Geschäftspraktiken' }
      ],
      chat: {
        title: 'ÖkoBot Assistent',
        status: 'Jetzt online',
        greeting: '👋 Hallo! Ich bin hier, um bei Ihren grünen Lieferbedürfnissen zu helfen. Wie kann ich Ihnen heute helfen?',
        buttons: ['Angebot erhalten', 'Paket verfolgen', 'Servicegebiete'],
        placeholder: 'Geben Sie Ihre Nachricht ein...',
        buttonLabel: 'Nachricht senden'
      },
      copyright: '© 2025 GL GRÜNE LOGISTIK UND REINIGUNGSDIENSTE. Alle Rechte vorbehalten.',
      carbonNeutral: 'Klimaneutral seit 2023'
    },
    en: {
      company: 'GL GRÜNE LOGISTIK UND REINIGUNGSDIENSTE',
      description: 'Revolutionary sustainable logistics solutions powered by our commitment to environmental responsibility and cutting-edge technology.',
      address: 'North Rhine Westphalia Dusseldorf',
      phone: '+49 176 43610305',
      email: 'deg@gl-logistik-reinigung.de',
      openingHours: {
        title: 'Opening Hours',
        weekdays: 'Monday to Friday: 8:00 AM - 6:00 PM',
        saturday: 'Saturday: 9:00 AM - 4:00 PM',
        sunday: 'Sunday: Closed'
      },
      newsletter: {
        title: 'Stay Updated on',
        titleHighlight: 'Green Innovation',
        subtitle: 'Get the latest sustainability insights, delivery updates, and eco-friendly tips',
        placeholder: 'Enter your email',
        subscribe: 'Subscribe'
      },
      links: {
        services: {
          title: 'Services',
          items: [
            { name: 'Moving Services', href: '#moving' },
            { name: 'Logistics Solutions', href: '#logistics' },
            { name: 'Food Delivery', href: '#food' },
            { name: 'Cleaning Services', href: '#cleaning' }
          ]
        },
        company: {
          title: 'Company',
          items: [
            { name: 'About Us', href: '#about' },
            { name: 'Our Mission', href: '#mission' },
            { name: 'Careers', href: '#careers' },
            { name: 'Press', href: '#press' }
          ]
        },
        support: {
          title: 'Support',
          items: [
            { name: 'Help Center', href: '#help' },
            { name: 'Contact Us', href: '#contact' },
            { name: 'Track Package', href: '#track' },
            { name: 'Service Areas', href: '#areas' }
          ]
        },
        legal: {
          title: 'Legal',
          items: [
            { name: 'Privacy Policy', href: '#privacy' },
            { name: 'Terms of Service', href: '#terms' },
            { name: 'Cookie Policy', href: '#cookies' },
            { name: 'Sustainability Report', href: '#sustainability' }
          ]
        }
      },
      certifications: [
        { name: 'Certified B Corp', description: 'Verified social and environmental performance' },
        { name: 'Carbon Neutral', description: 'Certified net-zero carbon emissions' },
        { name: 'Green Business', description: 'Sustainable business practices certified' }
      ],
      chat: {
        title: 'EcoBot Assistant',
        status: 'Online now',
        greeting: '👋 Hi there! I\'m here to help with your green delivery needs. How can I assist you today?',
        buttons: ['Get a quote', 'Track package', 'Service areas'],
        placeholder: 'Type your message...',
        buttonLabel: 'Send message',
       
      },
      copyright: '© 2025 GL GRÜNE LOGISTIK UND REINIGUNGSDIENSTE. All rights reserved.',
      
    }
  };

  const t = translations[language];

  const footerLinks = {
    services: t.links.services.items,
    company: t.links.company.items,
    support: t.links.support.items,
    legal: t.links.legal.items,
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#facebook' },
    { name: 'Twitter', icon: Twitter, href: '#twitter' },
    { name: 'Instagram', icon: Instagram, href: '#instagram' },
    { name: 'LinkedIn', icon: Linkedin, href: '#linkedin' },
  ];

  const certifications = t.certifications;

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">
      {/* Live Chat Widget */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
      >
        <motion.button
          onClick={() => setChatOpen(!chatOpen)}
          className="relative w-16 h-16 bg-gradient-to-br from-emerald-500 to-lime-500 rounded-full shadow-2xl flex items-center justify-center group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={chatOpen ? {} : { y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Leaf-shaped chat icon */}
          <div className="relative">
            <Leaf className="w-8 h-8 text-white" />
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">!</span>
            </div>
          </div>
          
          {/* Pulsing ring */}
          <div className="absolute inset-0 rounded-full bg-emerald-400 opacity-30 animate-ping"></div>
        </motion.button>

        {/* Chat Window */}
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="absolute bottom-20 right-0 w-80 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden z-50"
          >
            <div className="bg-gradient-to-r from-emerald-500 to-lime-500 p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{t.chat.title}</h4>
                  <p className="text-emerald-100 text-sm">{t.chat.status}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <div className="space-y-3 mb-4">
                <div className="bg-slate-700 rounded-lg p-3">
                  <p className="text-white text-sm">
                    {t.chat.greeting}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {t.chat.buttons.map((button, index) => (
                    <button key={index} className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs hover:bg-emerald-500/30 transition-colors">
                      {button}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t.chat.placeholder}
                  className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:border-emerald-500 focus:outline-none"
                />
                <button 
                  className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-lime-500 text-white rounded-lg hover:from-emerald-400 hover:to-lime-400 transition-all"
                  aria-label={t.chat.buttonLabel || 'Send message'}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Newsletter Section */}
        <motion.div
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 mb-16 border border-slate-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              {t.newsletter.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
                {t.newsletter.titleHighlight}
              </span>
            </h3>
            <p className="text-slate-300">
              {t.newsletter.subtitle}
            </p>
          </div>
          
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
            <div className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.newsletter.placeholder}
                className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                required
              />
              <motion.button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-lime-500 text-white font-semibold rounded-lg hover:from-emerald-400 hover:to-lime-400 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t.newsletter.subscribe}
              </motion.button>
            </div>
          </form>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <div className="w-32 h-16 flex items-center">
                  <img 
                    src="/images/Logo.png" 
                    alt="GL GRÜNE LOGISTIK Logo" 
                    className="h-full w-auto object-contain"
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mt-2">{t.company}</h3>
              </div>
              
              <p className="text-slate-300 mb-6 leading-relaxed">
                {t.description}
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>{t.address}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>{t.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span>{t.email}</span>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700">
                  <h4 className="text-sm font-semibold text-emerald-400 mb-2">{t.openingHours.title}</h4>
                  <div className="space-y-1 text-slate-300 text-sm">
                    <div>{t.openingHours.weekdays}</div>
                    <div>{t.openingHours.saturday}</div>
                    <div>{t.openingHours.sunday}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white mb-4 capitalize">
                {category === 'services' ? t.links.services.title :
                 category === 'company' ? t.links.company.title :
                 category === 'support' ? t.links.support.title :
                 t.links.legal.title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-slate-300 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-1 group"
                    >
                      {link.name}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          className="grid sm:grid-cols-3 gap-6 mb-12 p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              className="text-center group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-emerald-500/20 to-lime-500/20 rounded-full flex items-center justify-center group-hover:from-emerald-500/30 group-hover:to-lime-500/30 transition-all duration-300">
                <Award className="w-8 h-8 text-emerald-400" />
              </div>
              <h5 className="text-white font-semibold mb-2">{cert.name}</h5>
              <p className="text-slate-400 text-sm">{cert.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-700">
          <motion.div
            className="flex items-center gap-6 mb-4 md:mb-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-400">
              {t.copyright}
            </p>
            <div className="flex items-center gap-2 text-emerald-400">
              <Leaf className="w-4 h-4" />
              <span className="text-sm font-medium">{t.carbonNeutral}</span>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                className="w-10 h-10 bg-slate-800 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/50 rounded-full flex items-center justify-center transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon className="w-4 h-4 text-slate-400 hover:text-emerald-400 transition-colors" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;