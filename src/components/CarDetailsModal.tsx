import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Star } from 'lucide-react';
import { CarItem } from '../types';

interface CarDetailsModalProps {
  car: CarItem;
  onClose: () => void;
}

const CarDetailsModal = ({ car, onClose }: CarDetailsModalProps) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="absolute inset-0 bg-black/60 backdrop-blur-sm"
    />
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row"
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors z-20"
      >
        <ArrowLeft className="w-5 h-5 text-primary-dark" />
      </button>
      
      <div className="md:w-1/2 h-64 md:h-auto relative">
        <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
        <div className="absolute bottom-6 left-6 text-white md:hidden">
          <h3 className="text-3xl font-display">{car.name}</h3>
          <p className="text-primary-light font-bold">{car.brand}</p>
        </div>
      </div>
      
      <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto max-h-[80vh]">
        <div className="hidden md:block mb-8">
          <span className="text-sm font-bold text-primary uppercase tracking-widest">{car.brand}</span>
          <h3 className="text-4xl font-display text-primary-dark mt-1">{car.name}</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-50 p-4 rounded-2xl">
            <div className="text-xs text-gray-400 font-bold uppercase mb-1">Year</div>
            <div className="text-lg font-bold text-primary-dark">{car.year}</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl">
            <div className="text-xs text-gray-400 font-bold uppercase mb-1">Type</div>
            <div className="text-lg font-bold text-primary-dark">{car.type}</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl">
            <div className="text-xs text-gray-400 font-bold uppercase mb-1">Rating</div>
            <div className="text-lg font-bold text-primary-dark flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" /> {car.rating}
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl">
            <div className="text-xs text-gray-400 font-bold uppercase mb-1">Price</div>
            <div className="text-lg font-bold text-primary">₹ {(car.price / 100000).toFixed(1)} L</div>
          </div>
        </div>
        
        <div className="mb-8">
          <h4 className="font-bold text-primary-dark mb-4">Key Features</h4>
          <div className="flex flex-wrap gap-2">
            {car.tags.map(tag => (
              <span key={tag} className="px-4 py-2 bg-primary-light/30 text-primary rounded-full text-sm font-bold">
                {tag}
              </span>
            ))}
            <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-bold">Premium Audio</span>
            <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-bold">Safety Suite</span>
          </div>
        </div>
        
        <p className="text-gray-600 leading-relaxed mb-8">
          Experience the pinnacle of automotive engineering with the {car.brand} {car.name}. 
          This {car.year} model combines performance, luxury, and cutting-edge technology 
          to deliver an unparalleled driving experience.
        </p>
        
        <button 
          onClick={onClose}
          className="w-full py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
        >
          Close Details
        </button>
      </div>
    </motion.div>
  </div>
);

export default CarDetailsModal;
