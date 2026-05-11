import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(n || 0));

const Producto = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    products,
    addToCart,
    toggleFavorite,
    isFavorite,
    cart,
  } = useApp();

  const producto = products.find((p) => String(p.id) === String(id));

  if (!producto) {
    return (
      <div className="max-w-7xl mx-auto p-10 text-center">
        <p className="text-gray-700 mb-4">Producto no encontrado.</p>
        <Link to="/" className="text-blue-600 font-medium hover:underline">
          Volver al inicio
        </Link>
      </div>
    );
  }

  const inCart = cart.find((line) => line.id === producto.id);
  const qtyInCart = inCart ? inCart.quantity || 1 : 0;
  const fav = isFavorite(producto.id);

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="flex gap-4">
        <div className="flex flex-col gap-2">
          <img
            src={producto.image}
            alt=""
            className="w-12 h-12 border border-blue-600 p-1 object-contain bg-white"
          />
        </div>
        <div className="flex-1 border p-4 flex justify-center items-center bg-gray-50 rounded-lg">
          <img
            src={producto.image}
            alt={producto.name}
            className="max-h-[500px] object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-sm text-gray-500">
          <Link to="/todaslascategorias" className="hover:underline">
            {producto.category}
          </Link>
        </p>
        <h1 className="text-2xl font-bold text-gray-800">{producto.name}</h1>
        {producto.storeName ? (
          <p className="text-sm text-gray-600">
            Vendido y enviado por{' '}
            <span className="text-blue-600 font-medium">{producto.storeName}</span>
          </p>
        ) : (
          <p className="text-blue-600 text-sm">Artículo de un vendedor de la comunidad</p>
        )}
        <div className="border-t border-b py-4 bg-gray-50 px-4 rounded-md">
          <span className="text-gray-500 text-sm">Precio:</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900">
              {formatCOP(producto.price)}
            </span>
          </div>
        </div>

        {qtyInCart > 0 && (
          <p className="text-sm text-gray-600">
            Tienes <strong>{qtyInCart}</strong> en el carrito.
          </p>
        )}

        <div className="flex flex-col gap-3 mt-4">
          <button
            type="button"
            onClick={() => {
              addToCart(producto);
              navigate('/pago');
            }}
            className="w-full bg-[#0053f0] text-white py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
          >
            Comprar ahora
          </button>
          <button
            type="button"
            onClick={() => addToCart(producto)}
            className="w-full bg-[#3498db1a] text-[#0053f0] py-3 rounded-full font-bold border border-[#0053f0] hover:bg-blue-50 transition-colors"
          >
            Añadir al carrito
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(producto)}
            className={`w-full border py-3 rounded-full font-bold flex items-center justify-center gap-2 transition-colors ${
              fav
                ? 'border-red-400 text-red-600 bg-red-50'
                : 'border-gray-800 text-gray-900 hover:bg-gray-50'
            }`}
          >
            <i className={`fi ${fav ? 'fi-sr-heart' : 'fi-rr-heart'}`} />
            {fav ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Producto;
