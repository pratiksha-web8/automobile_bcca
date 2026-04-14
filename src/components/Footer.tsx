import React from 'react';
import { Car, Globe } from 'lucide-react';
import { View } from '../types';

interface FooterProps {
  setView: (v: View) => void;
}

const Footer = ({ setView }: FooterProps) => (
  <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <Car className="w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold text-primary-dark">AutoDrive</span>
          </div>
          <p className="text-gray-500 max-w-sm mb-8">
            Revolutionizing automotive management with cutting-edge technology and data-driven insights. 
            Empowering dealers and fleet owners worldwide.
          </p>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'Instagram', 'Facebook'].map(social => (
              <a key={social} href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all">
                <span className="sr-only">{social}</span>
                <Globe className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h5 className="font-display font-bold text-lg mb-6">Quick Links</h5>
          <ul className="space-y-4 text-gray-500 font-medium">
            <li onClick={() => setView('home')} className="cursor-pointer hover:text-primary transition-colors">Home</li>
            <li onClick={() => setView('cars')} className="cursor-pointer hover:text-primary transition-colors">Cars</li>
            <li onClick={() => setView('services')} className="cursor-pointer hover:text-primary transition-colors">Services</li>
          </ul>
        </div>
        <div>
          <h5 className="font-display font-bold text-lg mb-6">Support</h5>
          <ul className="space-y-4 text-gray-500 font-medium">
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-gray-200 text-center text-gray-400 text-sm font-medium">
        © 2024 AutoDrive Management System. All rights reserved. | Pune, Maharashtra
      </div>
    </div>
  </footer>
);

export default Footer;
