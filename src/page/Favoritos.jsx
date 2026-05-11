import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(n || 0));

const Favoritos = () => {
  const { favorites, toggleFavorite, addToCart } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Favoritos</h1>
      <p className="text-gray-600 text-sm mb-10">
        Artículos que guardaste para más tarde. Puedes añadirlos al carrito en
        cualquier momento.
      </p>

      {!favorites?.length ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500 mb-4">Aún no tienes favoritos.</p>
          <Link
            to="/"
            className="text-blue-600 font-medium hover:underline"
          >
            Ir al inicio
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {favorites.map((product) => (
            <article
              key={product.id}
              className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden mb-4">
                <Link to={`/producto/${product.id}`}>
                  <img
                    src={product.image || 'https://via.placeholder.com/300'}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleFavorite(product)}
                  className="absolute top-2 right-2 w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-red-500 hover:bg-red-50"
                  aria-label="Quitar de favoritos"
                >
                  <i className="fi fi-sr-heart" />
                </button>
              </div>
              <Link
                to={`/producto/${product.id}`}
                className="text-sm font-medium text-gray-800 line-clamp-2 hover:text-blue-600 hover:underline flex-1"
              >
                {product.name}
              </Link>
              <p className="text-lg font-bold text-gray-900 mt-2">
                {formatCOP(product.price)}
              </p>
              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="flex-1 py-2 rounded-full text-sm font-bold bg-[#0053f0] text-white hover:bg-blue-700"
                >
                  Añadir al carrito
                </button>
                <Link
                  to={`/producto/${product.id}`}
                  className="py-2 px-4 rounded-full text-sm font-bold border border-gray-300 text-gray-800 hover:bg-gray-50 text-center"
                >
                  Ver
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favoritos;
