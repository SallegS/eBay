import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white text-[#333] w-full">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-5 gap-8 text-[12px]">
        {/* Columna 1: Comprar */}
        <div>
          <h3 className="font-bold mb-3 text-[14px]">Comprar</h3>
          <ul className="space-y-1.5">
            <li><Link to="/todaslascategorias#ofertas" className="hover:underline">ebay Ofertas</Link></li>
            <li><Link to="/todaslascategorias" className="hover:underline">Todas las categorías</Link></li>
          </ul>
        </div>

        {/* Columna 2: Vender */}
        <div>
          <h3 className="font-bold mb-3 text-[14px]">Vender</h3>
          <ul className="space-y-1.5">
            <li><Link to="/vender" className="hover:underline">Vender artículos</Link></li>
          </ul>
        </div>

        {/* Columna 3: Información */}
        <div>
          <h3 className="font-bold mb-3 text-[14px]">Información</h3>
          <ul className="space-y-1.5">
            <li><Link to="#" className="hover:underline">Acerca de eBay</Link></li>
            <li><Link to="#" className="hover:underline">Avisos</Link></li>
            <li><Link to="#" className="hover:underline">Políticas</Link></li>
          </ul>
        </div>

        {/* Columna 4: Ayuda */}
        <div>
          <h3 className="font-bold mb-3 text-[14px]">Ayuda</h3>
          <ul className="space-y-1.5">
            <li><Link to="#" className="hover:underline">Centro de ayuda y contacto</Link></li>
            <li><Link to="#" className="hover:underline">Resolución de problemas</Link></li>
          </ul>
        </div>

        {/* Columna 5: Comunidad */}
        <div>
          <h3 className="font-bold mb-3 text-[14px]">Comunidad</h3>
          <ul className="space-y-1.5">
            <li><Link to="#" className="hover:underline">Anuncios</Link></li>
            <li><Link to="#" className="hover:underline">Foros de discusión</Link></li>
          </ul>
        </div>
      </div>

      {/* Barra de Copyright */}
      <div className="max-w-7xl mx-auto px-4 py-4 border-t border-gray-200 text-center text-[11px] text-gray-500">
        <p>&copy; 1995-2024 eBay Inc. Todos los derechos reservados. <Link to="#" className="underline hover:text-blue-600">Condiciones de uso</Link>, <Link to="#" className="underline hover:text-blue-600">Aviso de privacidad</Link> y <Link to="#" className="underline hover:text-blue-600">Cookies</Link>.</p>
      </div>
    </footer>
  );
};

export default Footer;