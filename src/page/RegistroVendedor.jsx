import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const RegistroVendedor = () => {
  const { user, loading, role, updateRole } = useAuth();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const normalized = role?.toLowerCase?.() ?? '';

  if (!loading && user && normalized === 'vendedor') {
    return <Navigate to="/vender" replace />;
  }

  const handleBecomeVendor = async () => {
    setErr('');
    setBusy(true);
    try {
      await updateRole('vendedor');
    } catch (e) {
      setErr(e.message ?? 'No se pudo actualizar el rol.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="max-w-xl mx-auto py-16 px-6"
      style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
    >
      <Link to="/" style={{ display: 'flex', justifyContent: 'center' }}>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
          className="w-24 mb-2"
          alt="eBay"
        />
      </Link>
      <h1 className="text-3xl font-bold text-center text-gray-900">
        Registro de vendedor
      </h1>
      <p className="text-center text-gray-600 text-sm leading-relaxed">
        Para publicar artículos necesitas una cuenta con rol de vendedor. Si aún
        no tienes cuenta, regístrate y elige &quot;Vendedor&quot;. Si ya eres
        comprador, puedes activar el rol de vendedor aquí.
      </p>

      {err && (
        <div
          className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
          role="alert"
          style={{ display: 'flex', alignItems: 'center' }}
        >
          {err}
        </div>
      )}

      <div
        className="bg-gray-50 border border-gray-200 rounded-xl p-6"
        style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
      >
        {!loading && !user && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p className="text-sm font-medium text-gray-800">
              No has iniciado sesión
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link
                to="/login"
                className="flex-1 min-w-[140px] text-center bg-[#0053f0] text-white py-3 rounded-full font-bold text-sm hover:bg-blue-700"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                Iniciar sesión
              </Link>
              <Link
                to="/register"
                className="flex-1 min-w-[140px] text-center border-2 border-gray-800 py-3 rounded-full font-bold text-sm hover:bg-gray-50"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                Crear cuenta
              </Link>
            </div>
          </div>
        )}

        {!loading && user && normalized === 'comprador' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p className="text-sm text-gray-700">
              Tu cuenta es de <strong>comprador</strong>. Activa el rol de
              vendedor para publicar productos.
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={handleBecomeVendor}
              className="bg-[#0053f0] text-white py-3 rounded-full font-bold disabled:opacity-60"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {busy ? 'Actualizando…' : 'Ser vendedor'}
            </button>
          </div>
        )}

        {loading && (
          <p className="text-center text-gray-500 text-sm">Cargando…</p>
        )}
      </div>

      <Link
        to="/"
        className="text-center text-blue-600 text-sm hover:underline"
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        Volver al inicio
      </Link>
    </div>
  );
};

export default RegistroVendedor;
