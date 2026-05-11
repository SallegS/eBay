import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const TodasLasCategorias = () => {
  const [searchParams] = useSearchParams();
  const {
    productsFilteredBySearch,
    setSearchQuery,
    toggleFavorite,
    isFavorite,
  } = useApp();

  useEffect(() => {
    const fromUrl = searchParams.get('search') ?? '';
    setSearchQuery(fromUrl);
  }, [searchParams, setSearchQuery]);

  const categoriasConfig = [
    { id: 'ofertas', nombre: 'Ofertas' },
    { id: 'tecnologia', nombre: 'Tecnología' },
    { id: 'moda', nombre: 'Moda' },
    { id: 'hogar', nombre: 'Hogar y Jardín' },
    { id: 'motores', nombre: 'Motores' },
    { id: 'coleccionables', nombre: 'Coleccionables' },
    { id: 'deportes', nombre: 'Deportes' },
    { id: 'juguetes', nombre: 'Juguetes' },
  ];

  return (
    <div className="max-w-7xl mx-auto flex px-4 mt-8 gap-10">
      <aside className="w-64 flex-shrink-0">
        <div className="sticky top-28">
          <h2 className="font-bold text-xl mb-6 text-black border-b pb-2">
            Todas las categorías
          </h2>
          <ul className="space-y-4">
            {categoriasConfig.map((cat) => (
              <li key={cat.id}>
                <a
                  href={`#${cat.id}`}
                  className="text-gray-600 hover:text-blue-600 hover:underline text-sm block font-medium transition-colors"
                >
                  {cat.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="flex-1 min-h-screen border-l pl-10">
        {categoriasConfig.map((cat) => {
          const productosFiltrados = productsFilteredBySearch.filter(
            (p) =>
              p.category?.toLowerCase() === cat.nombre.toLowerCase() ||
              (cat.id === 'ofertas' && p.price < 500000)
          );

          return (
            <div key={cat.id} id={cat.id} className="mb-20 scroll-mt-28">
              <div className="flex justify-between items-baseline border-b border-gray-100 pb-2 mb-8">
                <h3 className="text-3xl font-bold text-gray-900">{cat.nombre}</h3>
                <span className="text-sm text-gray-400 font-medium">
                  {productosFiltrados.length} artículos encontrados
                </span>
              </div>

              {productosFiltrados.length > 0 ? (
                <div
                  className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                  style={{ alignItems: 'stretch' }}
                >
                  {productosFiltrados.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      toggleFavorite={toggleFavorite}
                      isFavorite={isFavorite}
                      className="w-full min-w-0 max-w-none border border-gray-100 rounded-xl p-3 shadow-sm hover:shadow-md"
                      imageClassName="rounded-xl border border-gray-100"
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 py-16 text-center rounded-2xl border-2 border-dashed border-gray-200">
                  <p className="text-gray-400 font-medium">
                    No hay artículos publicados en {cat.nombre}
                  </p>
                  <p className="text-xs text-gray-300 mt-1">
                    Sé el primero en vender algo aquí.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
};

export default TodasLasCategorias;
