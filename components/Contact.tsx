
import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-[#050714]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-4">Connect With Us</h2>
            <h3 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter">
              Let's Build<br />Something <span className="text-brand-500">Great</span> Together
            </h3>
            <p className="text-brand-100/60 text-lg mb-12 leading-relaxed font-medium">
              Ready to transform your vision into a scalable digital reality? Our team of tech experts is standing by to help you innovate and lead.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:bg-brand-500/10 group-hover:border-brand-500/30 transition-all">
                  <Mail className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <div className="text-xs text-brand-300 font-bold uppercase tracking-widest mb-1">Email</div>
                  <a href="mailto:hello@cypherbit.in" className="text-white text-lg font-bold hover:text-brand-400 transition-colors">hello@cypherbit.in</a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:bg-brand-500/10 group-hover:border-brand-500/30 transition-all">
                  <Phone className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <div className="text-xs text-brand-300 font-bold uppercase tracking-widest mb-1">Inquiries</div>
                  <div className="text-white text-lg font-bold">+1 (555) 123-4567</div>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:bg-brand-500/10 group-hover:border-brand-500/30 transition-all">
                  <MapPin className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <div className="text-xs text-brand-300 font-bold uppercase tracking-widest mb-1">Global Office</div>
                  <div className="text-white text-lg font-bold leading-tight">Silicon Valley, CA<br />Mumbai, IN</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-16">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-all transform hover:-translate-y-1">
                  <Icon className="w-6 h-6 text-white" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/[0.02] border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-xl relative z-10">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-brand-300 uppercase tracking-widest mb-3">First Name</label>
                    <input type="text" className="w-full bg-[#050714] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors" placeholder="Jane" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-300 uppercase tracking-widest mb-3">Last Name</label>
                    <input type="text" className="w-full bg-[#050714] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors" placeholder="Smith" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-300 uppercase tracking-widest mb-3">Work Email</label>
                  <input type="email" className="w-full bg-[#050714] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors" placeholder="jane@innovate.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-300 uppercase tracking-widest mb-3">Requirement Type</label>
                  <select className="w-full bg-[#050714] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors appearance-none">
                    <option>Product Development</option>
                    <option>Enterprise Transformation</option>
                    <option>Cloud Migration</option>
                    <option>AI & Machine Learning</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-300 uppercase tracking-widest mb-3">Project Brief</label>
                  <textarea rows={4} className="w-full bg-[#050714] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-brand-500 transition-colors" placeholder="How can we help you scale?"></textarea>
                </div>
                <button className="w-full py-5 bg-brand-600 hover:bg-brand-500 text-white rounded-2xl font-black text-lg transition-all shadow-lg shadow-brand-600/20 active:scale-95">
                  Submit Inquiry
                </button>
              </form>
            </div>
            {/* Background glow using deepest palette blue */}
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-brand-800 rounded-[2.6rem] blur opacity-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
