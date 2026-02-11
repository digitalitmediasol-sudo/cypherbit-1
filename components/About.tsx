
import React from 'react';

const About: React.FC = () => {
  const stats = [
    { label: 'Successful Projects', value: '150+' },
    { label: 'Client Satisfaction', value: '98%' },
    { label: 'Expert Engineers', value: '50+' },
    { label: 'Countries Served', value: '12' },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-[#0A0A0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1">
            <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Our Mission</h2>
            <h3 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tighter">
              About CypherBit Technologies
            </h3>
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed font-medium">
              <p>
                CypherBit Technologies is a modern tech-driven company committed to delivering innovative, secure, and scalable digital solutions for business growth and digital transformation.
              </p>
              <p>
                We believe in precision, results, and long-term partnerships. Our approach combines state-of-the-art engineering with a deep understanding of business strategy to bridge the gap between complex technical possibilities and real-world outcomes.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-10 mt-16">
              {stats.map((stat, index) => (
                <div key={index} className="group">
                  <div className="text-4xl font-black text-white group-hover:text-blue-500 transition-colors">{stat.value}</div>
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
                alt="CypherBit Team" 
                className="w-full h-auto object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
              />
            </div>
            {/* Visual background elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
