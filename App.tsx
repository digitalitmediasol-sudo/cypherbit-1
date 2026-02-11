
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SmartAssistant from './components/SmartAssistant';

function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white selection:bg-blue-500/30 antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <About />
        <Contact />
      </main>
      <Footer />
      <SmartAssistant />
    </div>
  );
}

export default App;
