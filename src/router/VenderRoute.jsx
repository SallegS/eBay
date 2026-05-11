import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Vender from '../page/Vender';

const VenderRoute = () => {
  const { user, loading, role } = useAuth();

  if (loading) {
    return (
      <div
        className="max-w-2xl mx-auto p-16 text-center text-gray-600"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
      >
        <span>Cargando…</span>
      </div>
    );
  }

  if (!user || role?.toLowerCase?.() !== 'vendedor') {
    return <Navigate to="/registro-vendedor" replace />;
  }

  return <Vender />;
};

export default VenderRoute;
