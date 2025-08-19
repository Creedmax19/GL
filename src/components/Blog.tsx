import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Clock, User, Tag, ArrowRight, Search, Filter } from 'lucide-react';

interface BlogProps {
  language: 'de' | 'en';
}

const Blog: React.FC<BlogProps> = ({ language }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const translations = {
    de: {
      title: 'Einblicke &',
      titleHighlight: 'Innovation',
      subtitle: 'Bleiben Sie auf dem Laufenden über die neuesten Trends in nachhaltiger Logistik, Technologie und Umweltauswirkungen',
      searchPlaceholder: 'Artikel suchen...',
      categories: {
        all: 'Alle Beiträge',
        sustainability: 'Nachhaltigkeit',
        logistics: 'Logistik',
        technology: 'Technologie'
      },
      featured: 'Empfohlen',
      readMore: 'Weiterlesen'
    },
    en: {
      title: 'Insights &',
      titleHighlight: 'Innovation',
      subtitle: 'Stay updated with the latest trends in sustainable logistics, technology, and environmental impact',
      searchPlaceholder: 'Search articles...',
      categories: {
        all: 'All Posts',
        sustainability: 'Sustainability',
        logistics: 'Logistics',
        technology: 'Technology'
      },
      featured: 'Featured',
      readMore: 'Read More'
    }
  };

  const t = translations[language];

  const categories = [
    { id: 'all', name: t.categories.all, count: 12 },
    { id: 'sustainability', name: t.categories.sustainability, count: 5 },
    { id: 'logistics', name: t.categories.logistics, count: 4 },
    { id: 'technology', name: t.categories.technology, count: 3 },
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Carbon-Neutral Delivery: Electric Fleet Revolution',
      excerpt: 'Discover how our transition to 87% electric vehicles is transforming the logistics industry and reducing carbon emissions.',
      category: 'sustainability',
      author: 'Sarah Chen',
      date: '2025-01-15',
      readTime: '8 min read',
      image: 'https://images.pexels.com/photos/110844/pexels-photo-110844.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true,
    },
    {
      id: 2,
      title: 'AI-Powered Route Optimization: Reducing Delivery Times by 40%',
      excerpt: 'Learn about our machine learning algorithms that analyze traffic patterns, weather conditions, and package priorities.',
      category: 'technology',
      author: 'Marcus Rodriguez',
      date: '2025-01-12',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/63611/pexels-photo-63611.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
    {
      id: 3,
      title: 'Sustainable Packaging Revolution: From Plastic to Plants',
      excerpt: 'Exploring our new biodegradable packaging solutions made from agricultural waste and innovative plant-based materials.',
      category: 'sustainability',
      author: 'Dr. Emily Watson',
      date: '2025-01-10',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/4992828/pexels-photo-4992828.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
    {
      id: 4,
      title: 'Real-Time Tracking: The Technology Behind Transparent Logistics',
      excerpt: 'A deep dive into our GPS tracking systems, IoT sensors, and predictive delivery estimates.',
      category: 'technology',
      author: 'James Liu',
      date: '2025-01-08',
      readTime: '7 min read',
      image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
    {
      id: 5,
      title: 'Green Cleaning Solutions: Non-Toxic Products That Actually Work',
      excerpt: 'How we developed eco-friendly cleaning formulas without compromising on effectiveness.',
      category: 'sustainability',
      author: 'Maria Gonzalez',
      date: '2025-01-05',
      readTime: '4 min read',
      image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
    {
      id: 6,
      title: 'Last-Mile Delivery Challenges in Urban Environments',
      excerpt: 'Analyzing traffic congestion, parking limitations, and customer accessibility in metropolitan areas.',
      category: 'logistics',
      author: 'David Park',
      date: '2025-01-03',
      readTime: '9 min read',
      image: 'https://images.pexels.com/photos/1070080/pexels-photo-1070080.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <section className="py-20 bg-slate-900" ref={ref} id="blog">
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

        {/* Search and Filter */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-3 rounded-lg font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured Post */}
        {featuredPost && activeCategory === 'all' && (
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 group">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {t.featured}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4 text-sm text-slate-400">
                    <span className="capitalize bg-slate-700 px-2 py-1 rounded">{featuredPost.category}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(featuredPost.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400">
                      <User className="w-4 h-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    
                    <motion.button
                      className="inline-flex items-center text-emerald-400 font-semibold hover:text-emerald-300 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {t.readMore}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Regular Posts Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {regularPosts.map((post, index) => (
            <motion.div
              key={post.id}
              className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -5 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="capitalize bg-slate-900/80 backdrop-blur-sm text-emerald-400 px-2 py-1 rounded text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-emerald-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-slate-300 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <User className="w-3 h-3" />
                    <span>{post.author}</span>
                  </div>
                  
                  <motion.button
                    className="text-emerald-400 text-sm font-semibold hover:text-emerald-300 transition-colors"
                    whileHover={{ x: 3 }}
                  >
                    {t.readMore}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;