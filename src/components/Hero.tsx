import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { View } from '../types';

interface HeroProps {
  setView: (v: View) => void;
  isLoggedIn: boolean;
}

const Hero = ({ setView, isLoggedIn }: HeroProps) => (
  <section id="home" className="pt-32 pb-20 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl lg:text-7xl mb-6 text-primary-dark leading-tight">
            Manage Your <span className="text-primary">Automotive</span> Empire
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-lg">
            The all-in-one platform for modern dealerships and fleet owners. 
            Streamline operations, boost sales, and track everything in real-time.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setView('cars')} className="btn-primary flex items-center gap-2">
              Explore Fleet <ChevronRight className="w-4 h-4" />
            </button>
            <button onClick={() => isLoggedIn ? setView('services') : setView('login')} className="btn-outline">
              {isLoggedIn ? 'Our Services' : 'Get Started'}
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10"
        >
          <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-3xl -z-10 pointer-events-none" />
          <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 relative z-20">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-sm font-bold text-primary uppercase tracking-wider">Featured Vehicle</span>
                <h3 className="text-3xl font-display mt-1">Tesla Model S Plaid</h3>
              </div>
              <div className="bg-primary-light text-primary px-4 py-1 rounded-full font-bold">
                ₹ 85.0 L
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'HP', value: '1,020' },
                { label: '0-100', value: '2.1s' },
                { label: 'Top Speed', value: '322 km/h' },
              ].map((spec) => (
                <div key={spec.label} className="bg-gray-50 p-4 rounded-2xl text-center">
                  <div className="text-xs text-gray-500 font-bold uppercase mb-1">{spec.label}</div>
                  <div className="text-lg font-bold text-primary-dark">{spec.value}</div>
                </div>
              ))}
            </div>
            <img 
              src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800" 
              alt="Tesla Model S" 
              className="w-full h-64 object-cover rounded-2xl mb-6"
              referrerPolicy="no-referrer"
            />
            <button onClick={() => setView('cars')} className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-colors">
              View Full Fleet
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;
