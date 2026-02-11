
import React from 'react';
import { PORTFOLIO } from '../constants';
import { ExternalLink } from 'lucide-react';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 bg-[#050714] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-4">Our Work</h2>
            <h3 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Featured Case Studies
            </h3>
          </div>
          <p className="text-brand-200/50 max-w-md leading-relaxed">
            A showcase of digital transformation and precision engineering across various industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PORTFOLIO.map((item) => (
            <div 
              key={item.id} 
              className="group relative rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-brand-500/50 transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#050714] via-[#050714]/20 to-transparent opacity-90" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="text-brand-400 text-xs font-bold tracking-widest uppercase mb-2">{item.category}</div>
                <h4 className="text-2xl font-black text-white mb-2">{item.title}</h4>
                <p className="text-brand-100/60 text-sm line-clamp-2 mb-6 group-hover:text-white transition-colors">
                  {item.description}
                </p>
                <button className="flex items-center gap-2 text-brand-300 font-bold text-sm hover:text-brand-100 transition-colors">
                  View Details <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
