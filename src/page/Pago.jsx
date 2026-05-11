import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(n || 0));

const STEPS = [
  { id: 1, title: 'Pago confirmado', desc: 'Tu pago se ha registrado correctamente.' },
  { id: 2, title: 'En preparación', desc: 'El vendedor está preparando tu pedido.' },
  { id: 3, title: 'Enviado', desc: 'El paquete está en camino (simulación).' },
];

const Pago = () => {
  const {
    cart,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useApp();
  const [phase, setPhase] = useState('checkout');
  const [trackingStep, setTrackingStep] = useState(1);

  const handleConfirmPay = () => {
    if (!cart?.length) return;
    clearCart();
    setPhase('tracking');
    setTrackingStep(1);
  };

  useEffect(() => {
    if (phase !== 'tracking') return;
    if (trackingStep >= 3) return;
    const delay = trackingStep === 1 ? 1800 : 2200;
    const id = window.setTimeout(() => {
      setTrackingStep((s) => Math.min(3, s + 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [phase, trackingStep]);

  if (phase === 'tracking') {
    return (
      <div
        className="bg-[#f7f7f7] min-h-screen p-8"
        style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
      >
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-lg shadow-sm border w-full">
          <h1 className="text-2xl font-bold text-black mb-2 text-center">
            Seguimiento del pedido
          </h1>
          <p className="text-gray-600 text-sm text-center mb-10">
            Simulación del proceso tras confirmar la compra.
          </p>

          <div
            className="mb-10 max-w-xl mx-auto"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
            }}
          >
            {STEPS.map((s, index) => {
              const position = index + 1;
              const done = trackingStep > position;
              const current = trackingStep === position;
              const upcoming = trackingStep < position;
              return (
                <div
                  key={s.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '1rem',
                    minHeight: index < STEPS.length - 1 ? '5.5rem' : 'auto',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      width: '44px',
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '14px',
                        border: '2px solid',
                        transition: 'background 0.3s, border-color 0.3s, color 0.3s',
                        ...(done || current
                          ? {
                              backgroundColor: current ? '#3665f3' : '#16a34a',
                              borderColor: current ? '#3665f3' : '#16a34a',
                              color: '#fff',
                            }
                          : {
                              backgroundColor: '#f3f4f6',
                              borderColor: '#e5e7eb',
                              color: '#9ca3af',
                            }),
                      }}
                    >
                      {done ? '✓' : position}
                    </div>
                    {index < STEPS.length - 1 && (
                      <div
                        style={{
                          flex: 1,
                          width: '3px',
                          minHeight: '2rem',
                          marginTop: '4px',
                          backgroundColor:
                            trackingStep > position ? '#16a34a' : '#e5e7eb',
                          transition: 'background-color 0.45s ease',
                        }}
                        aria-hidden
                      />
                    )}
                  </div>
                  <div style={{ paddingBottom: index < STEPS.length - 1 ? '1rem' : 0 }}>
                    <p
                      className="font-bold text-base"
                      style={{ color: upcoming ? '#9ca3af' : '#111' }}
                    >
                      {s.title}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {trackingStep >= 3 && (
            <p className="text-center text-green-700 font-medium mb-8">
              ¡Listo! Tu pedido figura como enviado.
            </p>
          )}

          <div className="text-center">
            <Link
              to="/"
              className="inline-block bg-[#0053f0] text-white px-10 py-3 rounded-full font-bold hover:bg-blue-700"
            >
              Seguir comprando
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-[#f7f7f7] min-h-screen p-8"
      style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
    >
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-lg shadow-sm border w-full">
        <h1 className="text-3xl font-bold mb-2 text-black">Revisar pedido</h1>
        <p className="text-sm text-gray-600 mb-6">
          Revisa las cantidades antes de pagar. Puedes actualizar el carrito
          aquí. Los artículos provienen del catálogo publicado por vendedores en
          Supabase.
        </p>

        {!cart?.length ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">
              Tu carro está vacío actualmente.
            </p>
            <Link
              to="/todaslascategorias"
              className="text-blue-600 font-medium hover:underline"
            >
              Explorar categorías
            </Link>
          </div>
        ) : (
          <>
            <ul className="space-y-4">
              {cart.map((item) => {
                const qty = item.quantity || 1;
                const lineTotal = Number(item.price || 0) * qty;
                return (
                  <li
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 border-b pb-4"
                  >
                    <img
                      src={item.image}
                      className="w-20 h-20 object-contain border rounded bg-gray-50 flex-shrink-0"
                      alt=""
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/producto/${item.id}`}
                        className="font-medium text-black hover:text-blue-600 hover:underline block line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      <p className="text-sm text-gray-500 mt-1">
                        {formatCOP(item.price)} c/u
                      </p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <label className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="sr-only">Cantidad</span>
                        <input
                          type="number"
                          min="1"
                          max="99"
                          value={qty}
                          onChange={(e) =>
                            updateCartQuantity(item.id, e.target.value)
                          }
                          className="w-16 border rounded px-2 py-1 text-center"
                        />
                      </label>
                      <span className="font-bold text-black w-28 text-right">
                        {formatCOP(lineTotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm text-red-600 hover:underline px-2"
                      >
                        Quitar
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="text-right mt-10 pt-6 border-t">
              <p className="text-2xl font-bold text-black">
                Total: {formatCOP(cartTotal)}
              </p>
              <button
                type="button"
                onClick={handleConfirmPay}
                className="bg-[#0053f0] text-white px-12 py-3 rounded-full font-bold mt-4 hover:bg-blue-700 transition-colors"
              >
                Confirmar y pagar
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Pago;
