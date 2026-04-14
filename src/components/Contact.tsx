import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Lock, CheckCircle2 } from 'lucide-react';
import { CARS } from '../data/mockData';
import { View } from '../types';

interface ContactProps {
  isLoggedIn: boolean;
  setView: (v: View) => void;
}

const Contact = ({ isLoggedIn, setView }: ContactProps) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setView('login');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-16 rounded-[3rem] shadow-2xl border border-gray-100 inline-block"
          >
            <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-4xl font-display text-primary-dark mb-4">Request Received!</h2>
            <p className="text-gray-600 text-lg mb-8">Our team will contact you shortly regarding your car management details.</p>
            <button onClick={() => setSubmitted(false)} className="btn-primary">Send Another Request</button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="bg-primary-dark p-12 lg:p-20 text-white">
              <h2 className="text-4xl mb-8">Ready to Buy?</h2>
              <p className="text-primary-light/60 mb-12 text-lg">
                Fill in your details and the car you're interested in. Our experts will handle the rest.
              </p>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1">Our Location</div>
                    <p className="text-primary-light/60">AutoDrive Tech Hub, Baner, Pune, Maharashtra 411045, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1">Phone Number</div>
                    <p className="text-primary-light/60">+91 20 4567 8900</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1">Email Address</div>
                    <p className="text-primary-light/60">sales@autodrive.in</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-12 lg:p-20 relative">
              {!isLoggedIn && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex items-center justify-center p-8 text-center">
                  <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 max-w-sm">
                    <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-display text-primary-dark mb-2">Login Required</h3>
                    <p className="text-gray-500 mb-6">Please login to submit your car purchase request.</p>
                    <button onClick={() => setView('login')} className="btn-primary w-full">Login Now</button>
                  </div>
                </div>
              )}
              <form className="space-y-6" onSubmit={handleSend}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase">Email Address</label>
                    <input type="email" required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase">Phone Number</label>
                    <input type="tel" required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase">Select Car</label>
                    <select className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                      {CARS.map(car => (
                        <option key={car.id}>{car.brand} {car.name} ({car.year})</option>
                      ))}
                      <option>Other / Custom Request</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase">Inquiry Purpose</label>
                    <select className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                      <option>I want to buy a car</option>
                      <option>I have a car to sell/manage</option>
                      <option>Contact for partnership</option>
                      <option>General Inquiry</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase">Message / Special Requirements</label>
                  <textarea 
                    rows={4} 
                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" 
                    placeholder="Tell us more about your requirements..."
                  ></textarea>
                </div>
                <button className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 active:scale-[0.98]">
                  Send Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
