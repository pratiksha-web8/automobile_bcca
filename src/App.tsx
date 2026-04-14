import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { View } from './types';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import CarListings from './components/CarListings';
import Services from './components/Services';
import Contact from './components/Contact';
import LoginPage from './components/LoginPage';
import Footer from './components/Footer';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setView('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setView('home');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        currentView={view} 
        setView={setView} 
        isLoggedIn={isLoggedIn} 
        onLogout={handleLogout} 
      />
      
      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {view === 'home' && (
            <>
              <Hero setView={setView} isLoggedIn={isLoggedIn} />
              <StatsStrip />
              <Contact isLoggedIn={isLoggedIn} setView={setView} />
            </>
          )}
          {view === 'login' && <LoginPage onLogin={handleLogin} />}
          {view === 'cars' && <CarListings />}
          {view === 'services' && <Services />}
        </motion.main>
      </AnimatePresence>

      <Footer setView={setView} />
    </div>
  );
}
