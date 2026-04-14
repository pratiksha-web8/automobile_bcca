import React from 'react';
import { motion } from 'motion/react';
import { Settings, Activity, Truck, BarChart3, Users, Bell } from 'lucide-react';

const SERVICES = [
  { icon: <Settings className="w-6 h-6" />, title: 'Maintenance Tracking', desc: 'Automated service reminders and detailed maintenance history for every vehicle.' },
  { icon: <Activity className="w-6 h-6" />, title: 'Inventory Management', desc: 'Real-time stock tracking with automated reordering and valuation analytics.' },
  { icon: <Truck className="w-6 h-6" />, title: 'Vehicle Tracking', desc: 'GPS-enabled fleet monitoring with geofencing and route optimization.' },
  { icon: <BarChart3 className="w-6 h-6" />, title: 'Advanced Analytics', desc: 'Deep insights into sales performance, customer trends, and operational efficiency.' },
  { icon: <Users className="w-6 h-6" />, title: 'Customer Management', desc: 'Integrated CRM to manage leads, service requests, and loyalty programs.' },
  { icon: <Bell className="w-6 h-6" />, title: 'AI Alerts', desc: 'Predictive maintenance alerts and security notifications powered by AI.' },
];

const Services = () => (
  <section id="services" className="pt-32 pb-24 min-h-screen">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-5xl text-primary-dark mb-6">Our Services</h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          We provide end-to-end solutions for the automotive industry, 
          from inventory management to AI-driven analytics.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {SERVICES.map((service, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            key={service.title} 
            className="p-10 rounded-[2.5rem] border border-gray-100 bg-white card-hover shadow-sm"
          >
            <div className="w-16 h-16 bg-primary-light text-primary rounded-2xl flex items-center justify-center mb-8">
              {service.icon}
            </div>
            <h4 className="text-2xl font-display mb-4">{service.title}</h4>
            <p className="text-gray-600 leading-relaxed text-lg">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
