import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Star } from 'lucide-react';
import { CARS } from '../data/mockData';
import { CarItem } from '../types';
import CarDetailsModal from './CarDetailsModal';

const CarListings = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCar, setSelectedCar] = useState<CarItem | null>(null);

  const filteredCars = CARS.filter(car => 
    (car.name.toLowerCase().includes(search.toLowerCase()) || car.brand.toLowerCase().includes(search.toLowerCase())) &&
    (filter === 'All' || car.type === filter)
  );

  const featuredCars = CARS.slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredCars.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredCars.length]);

  return (
    <section id="cars" className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence>
          {selectedCar && (
            <CarDetailsModal car={selectedCar} onClose={() => setSelectedCar(null)} />
          )}
        </AnimatePresence>

        {/* Featured Slide Section */}
        <div className="mb-20 relative overflow-hidden rounded-[3rem] h-[500px] shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <img 
                src={featuredCars[activeSlide].image} 
                className="w-full h-full object-cover" 
                alt="Featured" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-center p-12 lg:p-20">
                <div className="max-w-xl text-white">
                  <motion.span 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="inline-block px-4 py-1 bg-primary rounded-full text-sm font-bold uppercase tracking-widest mb-4"
                  >
                    Featured Fleet
                  </motion.span>
                  <motion.h2 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl lg:text-6xl font-display mb-6"
                  >
                    {featuredCars[activeSlide].brand} <br />
                    <span className="text-primary-light">{featuredCars[activeSlide].name}</span>
                  </motion.h2>
                  <motion.button 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    onClick={() => setSelectedCar(featuredCars[activeSlide])}
                    className="btn-primary"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
            {featuredCars.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all ${activeSlide === idx ? 'w-8 bg-primary' : 'w-2 bg-white/50'}`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-5xl text-primary-dark mb-4">Explore Fleet</h2>
            <p className="text-gray-600 text-lg">Browse through our exclusive collection of high-end vehicles.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search cars..." 
                className="pl-12 pr-6 py-3 bg-white rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 w-full md:w-64"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex bg-white p-1 rounded-full border border-gray-200">
              {['All', 'Electric', 'Petrol', 'Diesel'].map((type) => (
                <button 
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === type ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:text-primary'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={car.id} 
              className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 card-hover shadow-sm"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-primary">
                  {car.year}
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-primary-light rounded-2xl flex items-center justify-center text-2xl">
                    {car.emoji}
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 font-bold">
                    <Star className="w-4 h-4 fill-current" /> {car.rating}
                  </div>
                </div>
                <div className="mb-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{car.brand}</span>
                  <h4 className="text-2xl font-display mt-1">{car.name}</h4>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {car.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div>
                    <div className="text-xs text-gray-400 font-bold uppercase">Price</div>
                    <div className="text-2xl font-display font-bold text-primary-dark">₹ {(car.price / 100000).toFixed(1)} L</div>
                  </div>
                  <button onClick={() => setSelectedCar(car)} className="btn-primary">View Details</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarListings;
