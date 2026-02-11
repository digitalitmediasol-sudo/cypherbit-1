
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden hero-gradient">
      {/* Dynamic background effects using brand palette */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[20%] right-[10%] w-[40rem] h-[40rem] bg-brand-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] left-[5%] w-[30rem] h-[30rem] bg-brand-800/20 rounded-full blur-[100px]" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-brand-500/20 bg-brand-500/5 text-brand-300 text-xs font-bold uppercase tracking-widest mb-8">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Next-Gen Tech Solutions
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-[0.9] mb-8 tracking-tighter">
          Empowering<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-500 to-brand-700">
            Digital Growth
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-brand-100/70 mb-12 leading-relaxed font-medium">
          Delivering secure, scalable software and digital platforms for businesses that demand innovation and precision.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="w-full sm:w-auto px-10 py-5 bg-brand-600 hover:bg-brand-500 text-white rounded-2xl font-black text-lg shadow-[0_0_30px_rgba(61,90,254,0.3)] transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
            Explore Solutions <ArrowRight className="w-5 h-5" />
          </button>
          <a href="#contact" className="w-full sm:w-auto px-10 py-5 glass-effect text-white rounded-2xl font-black text-lg hover:bg-white/10 transition-all border border-white/10 text-center">
            Contact Us
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <ChevronDown className="w-8 h-8 text-brand-300" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
