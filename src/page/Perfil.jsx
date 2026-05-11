import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const roleLabel = (r) => {
  if (r === 'seller') return 'Vendedor';
  if (r === 'buyer') return 'Comprador';
  return r ?? '—';
};

const Perfil = () => {
  const { user, profile, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center text-gray-600">
        Cargando perfil…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-700 mb-4">Inicia sesión para ver tu perfil.</p>
        <Link to="/login" className="text-[#0053f0] font-semibold hover:underline">
          Ir a iniciar sesión
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 w-full">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Mi perfil</h1>
      <p className="text-gray-600 text-sm mb-8">
        Datos sincronizados desde la tabla <code className="text-xs bg-gray-100 px-1 rounded">profiles</code> en Supabase.
      </p>

      <div
        className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm"
        style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Nombre
          </span>
          <span className="text-lg text-gray-900">
            {profile?.full_name?.trim() || 'Sin nombre'}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Correo
          </span>
          <span className="text-lg text-gray-900 break-all">{user.email}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Rol
          </span>
          <span className="text-lg text-gray-900">{roleLabel(profile?.role)}</span>
        </div>

        {profile?.id && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              ID de usuario
            </span>
            <span className="text-sm font-mono text-gray-600 break-all">{profile.id}</span>
          </div>
        )}

        <div
          className="pt-6 border-t border-gray-100"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-2 rounded-full border border-gray-300 text-gray-800 font-semibold hover:bg-gray-50"
          >
            Volver al inicio
          </Link>
          <button
            type="button"
            onClick={() => signOut().catch(() => {})}
            className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-[#0053f0] text-white font-semibold hover:bg-blue-700"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Perfil;
