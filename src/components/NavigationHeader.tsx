import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, Globe } from 'lucide-react';

// Smooth scroll to element with offset for fixed header
const scrollToSection = (id: string) => {
  const element = document.getElementById(id.replace('#', ''));
  if (element) {
    const headerOffset = 100; // Adjust this value based on your header height
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

interface NavigationHeaderProps {
  onQuoteClick: () => void;
  language: 'de' | 'en';
  onLanguageChange: (lang: 'de' | 'en') => void;
  isAdmin?: boolean;
}

const NavigationHeader: React.FC<NavigationHeaderProps> = ({ onQuoteClick, language, onLanguageChange, isAdmin = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
    // Use our smooth scroll function
    scrollToSection(href);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const translations = {
    de: {
      phone: '+49 176 43610305',
      email: 'deg@gl-logistik-reinigung.de',
      admin: 'Admin',
      serving: 'North Rhine Westphalia Dusseldorf',
      services: 'Dienstleistungen',
      logistics: 'Logistik',
      cleaning: 'Reinigung',
      about: 'Über uns',
      blog: 'Blog',
      testimonials: 'Bewertungen',
      getQuote: 'Angebot erhalten'
    },
    en: {
      phone: '+49 176 43610305',
      email: 'deg@gl-logistik-reinigung.de',
      admin: 'Admin',
      serving: 'North Rhine Westphalia Dusseldorf',
      services: 'Services',
      logistics: 'Logistics',
      cleaning: 'Cleaning',
      about: 'About',
      blog: 'Blog',
      testimonials: 'Testimonials',
      getQuote: 'Get Quote'
    }
  };

  const t = translations[language];

  const navItems = [
    { name: t.services, href: '#services' },
    { name: t.logistics, href: '#logistics' },
    { name: t.cleaning, href: '#cleaning' },
    { name: t.about, href: '#about' },
    { name: t.blog, href: '#blog' },
    { name: t.testimonials, href: '#testimonials' },
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-emerald-900 py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between text-sm text-emerald-100">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{t.phone}</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>{t.email}</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{t.serving}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ marginTop: isScrolled ? 0 : '48px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-40 h-16 flex items-center">
                <img 
                  src="/images/Logo.png" 
                  alt="GL GRÜNE LOGISTIK Logo" 
                  className="h-full w-auto object-contain"
                />
              </div>
              <span className="text-xl font-bold text-white">GL GRÜNE LOGISTIK UND REINIGUNGSDIENSTE</span>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-slate-300 hover:text-emerald-400 transition-colors duration-300 font-medium cursor-pointer"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.name}
                </motion.a>
              ))}
              {isAdmin && (
                <motion.a
                  href="/admin/blog"
                  className="text-slate-300 hover:text-emerald-400 transition-colors duration-300 font-medium cursor-pointer"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  {t.admin}
                </motion.a>
              )}
            </nav>

            {/* Language Switcher & CTA */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center bg-slate-800 rounded-full p-1">
                <button
                  onClick={() => onLanguageChange('de')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                    language === 'de'
                      ? 'bg-emerald-500 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  DE
                </button>
                <button
                  onClick={() => onLanguageChange('en')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                    language === 'en'
                      ? 'bg-emerald-500 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Desktop CTA Button */}
              <motion.button
                onClick={onQuoteClick}
                className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-emerald-500 to-lime-500 text-white font-semibold rounded-full hover:from-emerald-400 hover:to-lime-400 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t.getQuote}
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-white hover:bg-slate-700 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden bg-slate-900/98 backdrop-blur-md border-t border-slate-800"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-3 text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all duration-300 cursor-pointer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={(e) => {
                      handleNavClick(e, item.href);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    {item.name}
                  </motion.a>
                ))}
                {isAdmin && (
                  <motion.a
                    href="/admin/blog"
                    className="block px-4 py-3 text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all duration-300 cursor-pointer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navItems.length * 0.1 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t.admin}
                  </motion.a>
                )}
                <motion.button
                  onClick={() => {
                    onQuoteClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-emerald-500 to-lime-500 text-white font-semibold rounded-full hover:from-emerald-400 hover:to-lime-400 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.1 }}
                >
                  {t.getQuote}
                </motion.button>
                
                {/* Mobile Language Switcher */}
                <div className="flex items-center justify-center gap-2 mt-4 pt-4 border-t border-slate-700">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <div className="flex items-center space-x-4">
                  {isAdmin && (
                    <a 
                      href="/admin/blog" 
                      className="text-white hover:text-blue-300 transition-colors"
                      aria-label={translations[language].admin}
                    >
                      {translations[language].admin}
                    </a>
                  )}
                  <button 
                    onClick={() => onLanguageChange(language === 'de' ? 'en' : 'de')}
                    className="text-white hover:text-blue-300 transition-colors flex items-center"
                    aria-label={language === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln'}
                  >
                    <Globe className="w-4 h-4 mr-1" />
                    {language === 'de' ? 'EN' : 'DE'}
                  </button>
                </div>
                  <span className="text-slate-600">|</span>
                  <button
                    onClick={() => onLanguageChange('en')}
                    className={`px-3 py-1 rounded text-sm ${
                      language === 'en' ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default NavigationHeader;