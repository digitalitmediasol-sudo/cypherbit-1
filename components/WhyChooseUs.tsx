
import React from 'react';
import { VALUE_PROPS, ICONS } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-32 bg-[#050714]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-4">Value Proposition</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white">Why CypherBit Technologies?</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUE_PROPS.map((prop, index) => (
            <div key={index} className="p-8 rounded-3xl border border-white/5 bg-white/[0.01] hover:bg-brand-900/10 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                {ICONS[prop.icon]}
              </div>
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-brand-300 transition-colors">{prop.title}</h4>
              <p className="text-brand-100/50 leading-relaxed text-sm">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-20 p-12 rounded-[2rem] bg-gradient-to-r from-brand-600 to-brand-800 relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left">
              <h4 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Build Something Great?</h4>
              <p className="text-brand-100 font-medium">Connect with our team of innovators today.</p>
            </div>
            <button className="px-12 py-5 bg-white text-brand-700 rounded-2xl font-black text-lg shadow-xl shadow-black/20 hover:-translate-y-1 transition-transform">
              Start Your Journey
            </button>
          </div>
          {/* Decorative shapes using palette */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-950/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
