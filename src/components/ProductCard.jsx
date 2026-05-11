import React from 'react';
import { Link } from 'react-router-dom';

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(n || 0));

/**
 * Tarjeta de producto con favorito conectado a AppContext (toggleFavorite / isFavorite).
 */
export default function ProductCard({
  product,
  toggleFavorite,
  isFavorite,
  className = '',
  imageClassName = '',
}) {
  const fav = typeof isFavorite === 'function' ? isFavorite(product.id) : false;

  return (
    <div
      className={`group bg-white border border-transparent hover:border-gray-200 p-2 rounded-md transition-all ${className}`}
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      <div className={`relative aspect-square mb-2 overflow-hidden bg-gray-50 rounded-md ${imageClassName}`}>
        <Link to={`/producto/${product.id}`}>
          <img
            src={product.image || 'https://via.placeholder.com/200'}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform"
          />
        </Link>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite?.(product);
          }}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-colors ${
            fav ? 'bg-red-50 text-red-600' : 'bg-white hover:text-red-500'
          }`}
          aria-label={fav ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        >
          <i className={`fi ${fav ? 'fi-sr-heart' : 'fi-rr-heart'}`} />
        </button>
      </div>

      <Link to={`/producto/${product.id}`} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <p className="text-sm text-gray-700 line-clamp-2 h-10">{product.name}</p>

        <div className="mt-2">
          {product.discount > 0 && (
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs line-through text-gray-400">
                {formatCOP(
                  product.originalPrice ||
                    product.price / (1 - product.discount / 100)
                )}
              </span>
              <span className="text-xs font-bold text-green-600 bg-green-50 px-1 rounded">
                {product.discount}% OFF
              </span>
            </div>
          )}

          <p className="font-bold text-xl text-black">{formatCOP(product.price)}</p>

          <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider font-bold">
            Envío internacional gratuito
          </p>
        </div>
      </Link>
    </div>
  );
}
