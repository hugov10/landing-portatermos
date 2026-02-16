import React from 'react';
import { Flame } from 'lucide-react';

const Customization: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/leather.png')]"></div>
      
      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1620619767323-b95a89183081?q=80&w=1500&auto=format&fit=crop" 
            alt="Grabado a fuego en cuero" 
            className="rounded-sm shadow-2xl border border-gray-700"
          />
        </div>
        
        <div className="w-full md:w-1/2 text-left">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-orange-600 rounded-full">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <span className="text-orange-500 font-bold uppercase tracking-wider">Exclusividad</span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Hacelo Tuyo.
          </h2>
          
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            Grabamos tus iniciales o logo a fuego sobre el cuero. Un detalle de distinción para vos o el regalo perfecto para alguien especial.
          </p>
          
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 text-gray-300">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Personalización incluida en modelos Premium.
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Tipografía clásica Serif o Sans Serif.
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Grabado profundo que no se borra nunca.
            </li>
          </ul>

          <a href="#oferta" className="inline-block text-white border-b-2 border-orange-500 pb-1 hover:text-orange-500 transition-colors">
            Ver opciones de personalizado
          </a>
        </div>
      </div>
    </section>
  );
};

export default Customization;