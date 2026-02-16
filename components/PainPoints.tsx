import React from 'react';
import { XCircle, AlertTriangle } from 'lucide-react';

const PainPoints: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Cansado de los bolsos que se deforman?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Sabemos que tu equipo de mate no es barato. ¿Por qué transportarlo en algo que no lo protege?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute inset-0 bg-brand-200 rounded-lg transform rotate-3 scale-95 opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1500&auto=format&fit=crop" 
              alt="Persona frustrada con equipo inestable" 
              className="relative rounded-lg shadow-xl w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          <div className="order-1 md:order-2 space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-red-50 p-3 rounded-full shrink-0">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Inestabilidad peligrosa</h3>
                <p className="text-gray-600 leading-relaxed">
                  Sabemos lo frustrante que es que tu termo se golpee en el auto o que la yerba se vuelque por falta de estructura rígida.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-red-50 p-3 rounded-full shrink-0">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Materiales descartables</h3>
                <p className="text-gray-600 leading-relaxed">
                  La mayoría de los porta termos son de cuerina sintética que se pela a los pocos meses. El nuestro está diseñado para resistir el paso del tiempo.
                </p>
              </div>
            </div>
            
            <div className="pt-4 border-l-4 border-brand-600 pl-6">
               <p className="italic text-gray-700 font-medium">
                 "No es solo un bolso, es el seguro de vida de tu termo Stanley."
               </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;