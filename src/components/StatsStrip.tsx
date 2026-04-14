import React from 'react';

const StatsStrip = () => (
  <section className="bg-primary-dark py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Vehicles Listed', value: '12,450+' },
          { label: 'Happy Customers', value: '8,200+' },
          { label: 'Active Dealers', value: '450+' },
          { label: 'System Uptime', value: '99.9%' },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-4xl font-display font-bold text-white mb-1">{stat.value}</div>
            <div className="text-primary-light/60 font-medium uppercase tracking-widest text-xs">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsStrip;
