import React from 'react';
import { Car } from 'lucide-react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  setView: (v: View) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Navbar = ({ currentView, setView, isLoggedIn, onLogout }: NavbarProps) => (
  <nav className="fixed top-0 left-0 right-0 z-[60] bg-white/80 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <Car className="w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold text-primary-dark">AutoDrive</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => setView('home')} className={`font-medium transition-colors ${currentView === 'home' ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>Home</button>
          <button onClick={() => setView('cars')} className={`font-medium transition-colors ${currentView === 'cars' ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>Cars</button>
          <button onClick={() => setView('services')} className={`font-medium transition-colors ${currentView === 'services' ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>Services</button>
          {isLoggedIn ? (
            <button onClick={onLogout} className="btn-outline">Logout</button>
          ) : (
            <button onClick={() => setView('login')} className="btn-primary">Get Started</button>
          )}
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;
