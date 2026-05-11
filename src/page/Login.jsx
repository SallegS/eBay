import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Introduce correo y contraseña.');
      return;
    }
    setBusy(true);
    try {
      await signIn(email, password);
      toast.success('Sesión iniciada');
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(err.message ?? 'No se pudo iniciar sesión.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-20 px-6">
      <Link to="/" style={{ display: 'flex', justifyContent: 'center' }}>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
          className="w-24 mx-auto mb-10"
          alt="eBay"
        />
      </Link>
      <h1 className="text-3xl font-bold text-center mb-2">Inicia sesión en tu cuenta</h1>
      <p className="text-center text-sm mb-8">
        ¿Primera vez en eBay?{' '}
        <Link to="/register" className="text-blue-600 underline">
          Crear cuenta
        </Link>
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
        style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
      >
        <input
          type="email"
          autoComplete="email"
          placeholder="Correo electrónico"
          className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          autoComplete="current-password"
          placeholder="Contraseña"
          className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          disabled={busy}
          className="w-full bg-[#0053f0] text-white py-4 rounded-full font-bold text-lg disabled:opacity-60"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {busy ? 'Entrando…' : 'Continuar'}
        </button>
      </form>
    </div>
  );
};

export default Login;
