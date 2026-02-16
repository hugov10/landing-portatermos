import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4 text-center">
        
        <div className="mb-10">
          <h4 className="font-serif font-bold text-2xl text-brand-800 mb-2">La Sureña</h4>
          <p className="text-gray-500 text-sm">Compañeros de aventuras hechos a mano.</p>
        </div>

        <div className="mb-8">
            <h3 className="font-serif text-xl md:text-2xl text-gray-800 mb-6">
              No compres un bolso, invertí en un compañero de aventuras.
            </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm text-gray-500">
          <a href="#" className="hover:text-brand-600 underline decoration-dotted">Política de Privacidad</a>
          <a href="#" className="hover:text-brand-600 underline decoration-dotted">Términos y Condiciones</a>
          <a href="#" className="hover:text-brand-600 underline decoration-dotted">Contacto</a>
          <a href="#" className="hover:text-brand-600 underline decoration-dotted">Información de Envíos</a>
        </div>

        {/* Required Disclaimer for Meta Ads */}
        <div className="max-w-3xl mx-auto border-t border-gray-200 pt-8">
          <p className="text-xs text-gray-400 leading-normal mb-4">
            Este sitio no es parte del sitio web de Facebook o Facebook Inc. Además, este sitio no está respaldado por Facebook de ninguna manera. FACEBOOK es una marca registrada de FACEBOOK, Inc.
          </p>
          <p className="text-xs text-gray-400 leading-normal">
            &copy; {new Date().getFullYear()} La Sureña. Todos los derechos reservados. Industria Argentina.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;