import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { createClient } from '@supabase/supabase-js';
import { SessionContextProvider } from '@supabase/auth-helpers-react';
import NavigationHeader from './components/NavigationHeader';
import Hero from './components/Hero';
import ServicesGrid from './components/ServicesGrid';
import LogisticsSolutions from './components/LogisticsSolutions';
import CleaningServices from './components/CleaningServices';
import MovingServices from './components/MovingServices';
import DeliveryServices from './components/DeliveryServices';
import AboutSection from './components/AboutSection';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import BlogManager from './components/BlogManager';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/auth/Login';
import TestSupabase from './components/TestSupabase'; // Import the test component

function AppContent() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [language, setLanguage] = useState<'de' | 'en'>('de');
  const { isAdmin } = useAuth();

  const openQuoteModal = () => setIsQuoteModalOpen(true);
  const closeQuoteModal = () => setIsQuoteModalOpen(false);
  const handleLanguageChange = (lang: 'de' | 'en') => setLanguage(lang);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected admin routes */}
          <Route element={<ProtectedRoute adminOnly />}>
            <Route path="/admin/blog" element={<BlogManager language={language} />} />
          </Route>
          
          {/* Main app route */}
          <Route path="/test-supabase" element={<TestSupabase />} />
          
          <Route path="/" element={
            <>
              <NavigationHeader 
                onQuoteClick={openQuoteModal} 
                language={language} 
                onLanguageChange={handleLanguageChange} 
                isAdmin={isAdmin}
              />
              <Hero onQuoteClick={openQuoteModal} language={language} />
              <ServicesGrid language={language} />
              <MovingServices language={language} />
              <DeliveryServices language={language} />
              <LogisticsSolutions language={language} />
              <CleaningServices language={language} />
              <AboutSection language={language} />
              <Blog language={language} />
              <Testimonials language={language} />
              <Footer language={language} />
              <QuoteModal isOpen={isQuoteModalOpen} onClose={closeQuoteModal} />
            </>
          } />
        </Routes>
      </Router>
    </div>
  );
}

function App() {
      const [supabaseClient] = useState(() =>
    createClient(import.meta.env.VITE_SUPABASE_URL!, import.meta.env.VITE_SUPABASE_ANON_KEY!)
  );

  return (
    <SessionContextProvider supabaseClient={supabaseClient}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </SessionContextProvider>
  );
}

export default App;