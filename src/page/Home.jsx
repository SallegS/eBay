import React from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const bannerConfigs = {
  'Ofertas': {
    title: 'Grandes Descuentos de Temporada',
    desc: 'Ahorra hasta un 50% en productos seleccionados. Solo por tiempo limitado.',
    img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1600&auto=format&fit=crop',
    color: 'bg-red-600'
  },
  'Tecnología': {
    title: 'Lo último en tecnología Apple',
    desc: 'Consigue los mejores gadgets con hasta un 20% de descuento.',
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600',
    color: 'bg-[#3665f3]'
  },
  'Moda': {
    title: 'Renueva tu estilo personal',
    desc: 'Nuevas colecciones de temporada disponibles hoy.',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600',
    color: 'bg-black'
  },
  'Hogar y Jardín': {
    title: 'Tu hogar, tu santuario',
    desc: 'Todo para decorar y organizar tu espacio favorito.',
    img: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1600',
    color: 'bg-emerald-700'
  }
};
const Home = () => {
  // Añadimos una validación de seguridad por si useApp() devuelve undefined
  const context = useApp();
  const products = context?.products ?? [];
  const productsLoading = context?.productsLoading ?? false;
  const productsError = context?.productsError ?? null;
  const toggleFavorite = context?.toggleFavorite;
  const isFavorite = context?.isFavorite;
  const categories = ["Ofertas", "Tecnología", "Moda", "Hogar y Jardín"];

  const productsInSection = (catName) => {
    if (!products?.length) return [];
    if (catName === 'Ofertas') {
      // FILTRO CORRECTO: Solo productos con descuento mayor a 0
      return products.filter((p) => p.discount > 0);
    }
    return products.filter((p) => p.category === catName);
  };





  return (
    <div className="max-w-7xl mx-auto px-4 py-8 w-full">
      {productsLoading && (
        <div
          className="mb-6 p-3 rounded-lg bg-blue-50 border border-blue-100 text-blue-800 text-sm text-center"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
        >
          Cargando catálogo…
        </div>
      )}

      {productsError && (
        <div
          className="mb-6 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-sm"
          role="alert"
          style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
        >
          <span>
            No se pudo sincronizar con Supabase. Muestra el sitio con catálogo
            vacío. Revisa <code className="text-xs bg-amber-100 px-1 rounded">.env</code> y la tabla{' '}
            <code className="text-xs bg-amber-100 px-1 rounded">products</code>.
          </span>
        </div>
      )}

      {categories.map((catName) => {
        const currentBanner = bannerConfigs[catName];
        return (



          <section key={catName} className="mb-12">





            <div className="group relative w-full h-80 bg-gray-100 rounded-2xl mb-10 overflow-hidden shadow-md">
              <img
                src={currentBanner.img}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt={currentBanner.title}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent flex flex-col justify-center px-12 text-white">
                <h2 className="text-4xl font-bold mb-4 max-w-md leading-tight">
                  {currentBanner.title}
                </h2>
                <p className="text-lg mb-8 max-w-sm text-gray-200">
                  {currentBanner.desc}
                </p>
                <Link
                  to="/todaslascategorias"
                  className={`${currentBanner.color} text-white w-fit px-8 py-3 rounded-full font-bold text-lg hover:opacity-90 transition-all shadow-lg text-center`}
                >
                  Comprar ahora
                </Link>
              </div>
            </div>


            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">{catName}</h2>
              <Link to="/todaslascategorias" className="text-blue-600 hover:underline font-medium">Ver todo →</Link>
            </div>




            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
              {/* CAMBIO: Usamos la función productsInSection en lugar de filtrar aquí directamente */}
              {productsInSection(catName).length > 0 ? (
                productsInSection(catName).map((product) => (
                  <div key={product.id} className="min-w-[200px] max-w-[200px] snap-start">
                    <ProductCard
                      product={product}
                      toggleFavorite={toggleFavorite}
                      isFavorite={isFavorite}
                    />
                  </div>
                ))
              ) : (
                <div className="w-full text-center py-10 bg-gray-50 rounded-lg border-2 border-dashed">
                  <p className="text-gray-500">No hay productos en {catName}.</p>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default Home;