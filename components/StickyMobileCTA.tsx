import React, { useState, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';

const StickyMobileCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the hero section (approx 600px)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 p-4 bg-white border-t border-gray-200 md:hidden shadow-[0_-5px_20px_rgba(0,0,0,0.1)]">
      <button 
        onClick={() => document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' })}
        className="w-full bg-brand-600 text-white font-bold py-3 rounded-sm shadow-md flex items-center justify-center gap-2 active:bg-brand-700"
      >
        <ShoppingBag className="w-5 h-5" />
        Comprar Ahora
      </button>
    </div>
  );
};

export default StickyMobileCTA;