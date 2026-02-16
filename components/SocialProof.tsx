import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

const SocialProof: React.FC = () => {
  return (
    <section id="oferta" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Testimonial */}
        <div className="bg-brand-50 p-8 md:p-12 rounded-2xl relative mb-16">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-600 text-white p-4 rounded-full shadow-lg">
             <div className="flex gap-1">
               {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
             </div>
          </div>
          <blockquote className="text-center">
            <p className="text-xl md:text-2xl text-gray-800 font-serif italic leading-relaxed mb-6">
              "Desde que lo tengo, mi equipo de mate viaja seguro. La calidad del cuero es de otro nivel, el aroma al abrir la caja es increíble. Vale cada peso."
            </p>
            <footer className="font-bold text-gray-900">— Juan P., cliente verificado.</footer>
          </blockquote>
        </div>

        {/* Guarantee */}
        <div className="border-2 border-dashed border-brand-200 rounded-xl p-8 text-center bg-white">
          <div className="inline-flex justify-center items-center mb-4 text-green-600">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h3 className="font-bold text-2xl text-gray-900 mb-2">Garantía de Satisfacción Total</h3>
          <p className="text-gray-600 mb-8">
            Compra sin riesgos. Si no es el cuero que esperabas, tenés 30 días para devolverlo. 
            <br className="hidden md:block" /> 
            <strong>Garantía de por vida en costuras y remaches.</strong>
          </p>

          <div className="flex flex-col gap-4 max-w-md mx-auto">
            <button className="w-full bg-brand-700 hover:bg-brand-800 text-white text-xl font-bold py-4 px-8 rounded-sm shadow-xl transition-all hover:-translate-y-1">
              Ver modelos disponibles
            </button>
            <p className="text-xs text-gray-400 uppercase tracking-widest">
              Stock Limitado - Envío Gratis &gt; $50.000
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;