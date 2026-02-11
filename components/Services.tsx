
import React from 'react';
import { SERVICES, ICONS } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#050714]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-4">What We Do</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white">Our Core Services</h3>
          <p className="mt-4 text-brand-200/50 max-w-2xl mx-auto">
            Leveraging the latest technologies to solve your most complex business challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-brand-500/[0.03] transition-all hover:border-brand-500/50 hover:-translate-y-2 cursor-pointer"
            >
              <div className="mb-6 p-3 rounded-xl bg-brand-500/10 inline-block group-hover:scale-110 transition-transform">
                {ICONS[service.icon]}
              </div>
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-brand-300 transition-colors">{service.title}</h4>
              <p className="text-brand-100/60 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 flex items-center text-brand-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <span className="ml-2">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
