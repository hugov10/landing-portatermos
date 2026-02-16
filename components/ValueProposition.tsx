import React from 'react';
import { ShieldCheck, Anchor, Feather, Package } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-brand-600" />,
    feature: "Cuero Vacuno Premium",
    benefit: "No se rompe ni se pela. Gana carácter y belleza con los años (pátina natural)."
  },
  {
    icon: <Anchor className="w-8 h-8 text-brand-600" />,
    feature: "Estructura 100% Rígida",
    benefit: "Tu termo se mantiene siempre vertical. Cero derrames, máxima seguridad en el auto."
  },
  {
    icon: <Feather className="w-8 h-8 text-brand-600" />,
    feature: "Costuras de Talabartería",
    benefit: "Hilos encerados y remaches de bronce. Olvidate de manijas que se desprenden a mitad de camino."
  },
  {
    icon: <Package className="w-8 h-8 text-brand-600" />,
    feature: "Diseño Compacto Inteligente",
    benefit: "Todo lo que necesitás (termo, mate, yerba, bombilla) en un solo lugar, sin bultos innecesarios."
  }
];

const ValueProposition: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-brand-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-bold tracking-widest uppercase text-sm">Ingeniería Artesanal</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
            Lo que el producto hace por vos
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Transformamos materias primas nobles en soluciones funcionales para tu día a día.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-sm shadow-sm border-b-4 border-brand-600 hover:shadow-xl transition-shadow duration-300 group">
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-3 uppercase tracking-wide">
                {item.feature}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {item.benefit}
              </p>
            </div>
          ))}
        </div>

        {/* Visual Breaker Image */}
        <div className="mt-20 relative h-96 rounded-sm overflow-hidden shadow-2xl">
           <img 
            src="https://images.unsplash.com/photo-1549488347-1941df2a201c?q=80&w=2000&auto=format&fit=crop" 
            alt="Artesanía en cuero detalle" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h3 className="text-white font-serif text-3xl md:text-4xl text-center px-4">
              "La calidad se recuerda mucho tiempo después <br/> de haber olvidado el precio."
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;