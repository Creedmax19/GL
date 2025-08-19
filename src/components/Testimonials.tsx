import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, ChevronLeft, ChevronRight, Play, Quote } from 'lucide-react';

interface TestimonialsProps {
  language: 'de' | 'en';
}

const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [playingVideo, setPlayingVideo] = useState(null);

  const translations = {
    de: {
      title: 'Was unsere',
      titleHighlight: 'Kunden sagen',
      subtitle: 'Echte Geschichten von Unternehmen und Privatpersonen, die unsere nachhaltigen Lösungen erlebt haben',
      stats: {
        satisfaction: 'Kundenzufriedenheit',
        customers: 'Zufriedene Kunden',
        rating: 'Durchschnittsbewertung'
      }
    },
    en: {
      title: 'What Our',
      titleHighlight: 'Clients Say',
      subtitle: 'Real stories from businesses and individuals who\'ve experienced our sustainable solutions',
      stats: {
        satisfaction: 'Customer Satisfaction',
        customers: 'Happy Customers',
        rating: 'Average Rating'
      }
    }
  };

  const t = translations[language];

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      position: 'CEO, TechStart Inc.',
      company: 'TechStart Inc.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 5,
      text: 'GreenDelivery transformed our logistics completely. Their carbon-neutral approach aligns perfectly with our company values. The real-time tracking and electric fleet have reduced our environmental impact by 60%.',
      service: 'Business Logistics',
      videoThumbnail: true,
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      position: 'Restaurant Owner',
      company: 'Farm Fresh Bistro',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 5,
      text: 'The food delivery service is exceptional. Our customers love the biodegradable packaging, and the 30-minute delivery window has increased our sales by 40%. Truly sustainable and efficient.',
      service: 'Food Delivery',
      videoThumbnail: true,
    },
    {
      id: 3,
      name: 'Dr. Emily Carter',
      position: 'Clinic Director',
      company: 'HealthFirst Medical',
      image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 5,
      text: 'Their eco-friendly cleaning services exceed medical standards. The non-toxic products ensure patient safety while maintaining the highest cleanliness levels. Our staff allergies have disappeared.',
      service: 'Medical Cleaning',
      videoThumbnail: false,
    },
    {
      id: 4,
      name: 'James Rodriguez',
      position: 'Operations Manager',
      company: 'Global Manufacturing Co.',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 5,
      text: 'International shipping made simple. The AI-powered route optimization and customs support saved us 3 weeks per shipment. Their tracking system gives us complete visibility.',
      service: 'International Logistics',
      videoThumbnail: true,
    },
    {
      id: 5,
      name: 'Lisa Chen',
      position: 'Homeowner',
      company: 'Satisfied Customer',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 5,
      text: 'Moving day was stress-free with their electric trucks and careful handling. Everything arrived perfectly, and knowing it was carbon-neutral made us feel great about our choice.',
      service: 'Residential Moving',
      videoThumbnail: false,
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    if (window.innerWidth < 768) return [testimonials[currentIndex]];
    if (window.innerWidth < 1024) return testimonials.slice(currentIndex, currentIndex + 2);
    return testimonials.slice(currentIndex, currentIndex + 3);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-800 via-slate-900 to-emerald-950" ref={ref} id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            {t.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
              {t.titleHighlight}
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {getVisibleTestimonials().map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.id}-${currentIndex}`}
                  className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  {/* Video Play Button */}
                  {testimonial.videoThumbnail && (
                    <motion.button
                      className="absolute top-4 right-4 w-10 h-10 bg-emerald-500/20 hover:bg-emerald-500/30 rounded-full flex items-center justify-center transition-all duration-300"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setPlayingVideo(testimonial.id)}
                    >
                      <Play className="w-4 h-4 text-emerald-400 ml-0.5" />
                    </motion.button>
                  )}

                  {/* Quote Icon */}
                  <div className="flex justify-between items-start mb-6">
                    <Quote className="w-8 h-8 text-emerald-400/30" />
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-slate-300 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Service Badge */}
                  <div className="mb-6">
                    <span className="inline-block bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-sm font-medium">
                      {testimonial.service}
                    </span>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center gap-4">
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.05 }}
                    >
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500/30"
                      />
                      {testimonial.videoThumbnail && (
                        <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </motion.div>
                    
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-slate-400 text-sm">{testimonial.position}</p>
                      <p className="text-emerald-400 text-xs">{testimonial.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4">
            <motion.button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-slate-800 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/50 rounded-full flex items-center justify-center transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5 text-slate-400 hover:text-emerald-400" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    Math.floor(index / 3) === Math.floor(currentIndex / 3)
                      ? 'bg-emerald-400 w-6'
                      : 'bg-slate-600'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-slate-800 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/50 rounded-full flex items-center justify-center transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5 text-slate-400 hover:text-emerald-400" />
            </motion.button>
          </div>
        </div>

        {/* Statistics */}
        <motion.div
          className="grid sm:grid-cols-3 gap-8 mt-16 pt-16 border-t border-slate-700"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center">
            <h3 className="text-3xl font-bold text-emerald-400 mb-2">98.7%</h3>
            <p className="text-slate-300">{t.stats.satisfaction}</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-emerald-400 mb-2">25K+</h3>
            <p className="text-slate-300">{t.stats.customers}</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-emerald-400 mb-2">4.9/5</h3>
            <p className="text-slate-300">{t.stats.rating}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;