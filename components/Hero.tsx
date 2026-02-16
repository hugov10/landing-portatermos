import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToProduct = () => {
    document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[90vh] md:h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1616089737191-45037d0c7524?q=80&w=2070&auto=format&fit=crop" 
          alt="Matera de cuero en la naturaleza"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/50 to-brand-900/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center md:text-left pt-20">
        <div className="max-w-2xl mx-auto md:mx-0">
          <div className="inline-block px-3 py-1 mb-4 border border-brand-200/30 rounded-full bg-brand-900/40 backdrop-blur-md">
            <span className="text-brand-100 text-xs font-semibold tracking-wider uppercase">Edición Artesanal Limitada</span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-tight mb-6 shadow-sm">
            Tu ritual del mate merece un compañero para toda la vida.
          </h1>
          
          <p className="text-lg md:text-xl text-brand-100 mb-8 font-light leading-relaxed max-w-lg">
            Porta termos de cuero legítimo hechos a mano. Diseño robusto, elegancia artesanal y la máxima protección para tu equipo.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={scrollToProduct}
              className="group bg-brand-600 hover:bg-brand-500 text-white text-lg font-semibold py-4 px-8 rounded-sm shadow-lg shadow-brand-900/50 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Quiero el mío ahora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="md:hidden text-xs text-brand-200 mt-2 opacity-80">
              🔒 Envío seguro a todo el país
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;