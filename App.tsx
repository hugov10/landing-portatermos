import React from 'react';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import ValueProposition from './components/ValueProposition';
import Customization from './components/Customization';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-50 text-gray-900 font-sans selection:bg-brand-200 selection:text-brand-900">
      
      {/* Header / Logo Area - Simplified for "Dead End" approach (No Menu) */}
      <header className="absolute top-0 left-0 w-full z-20 py-4 px-6 flex justify-center md:justify-start">
        <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-sm shadow-sm border border-brand-100">
          <span className="font-serif font-bold text-xl tracking-widest text-brand-800 uppercase">
            La Sureña
          </span>
        </div>
      </header>

      <main>
        <Hero />
        <PainPoints />
        <ValueProposition />
        <Customization />
        <SocialProof />
      </main>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
}