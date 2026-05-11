import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';

const Register = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('comprador');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      toast.error('Indica tu nombre completo.');
      return;
    }
    if (!email.trim() || !password || password.length < 6) {
      toast.error('Correo válido y contraseña de al menos 6 caracteres.');
      return;
    }
    setBusy(true);
    try {
      const data = await signUp({
        email,
        password,
        fullName: fullName.trim(),
        role,
      });
      if (data?.session) {
        toast.success('Cuenta creada.');
        navigate(role === 'vendedor' ? '/vender' : '/');
      } else {
        toast.success(
          'Revisa tu correo para confirmar la cuenta antes de iniciar sesión.'
        );
        navigate('/login');
      }
    } catch (err) {
      toast.error(err.message ?? 'No se pudo crear la cuenta.');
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
      <h1 className="text-3xl font-bold text-center mb-2">Crear una cuenta</h1>
      <p className="text-center text-sm mb-8">
        ¿Ya eres usuario?{' '}
        <Link to="/login" className="text-blue-600 underline">
          Inicia sesión
        </Link>
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
      >
        <input
          type="text"
          autoComplete="name"
          placeholder="Nombre completo"
          className="w-full p-4 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          type="email"
          autoComplete="email"
          placeholder="Correo electrónico"
          className="w-full p-4 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          autoComplete="new-password"
          placeholder="Contraseña"
          className="w-full p-4 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
          <p className="text-sm font-bold mb-3">¿Cómo quieres usar eBay?</p>
          <div
            className="flex flex-col gap-3 sm:flex-row sm:gap-4"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}
          >
            <label
              className="flex-1 flex items-center gap-3 cursor-pointer py-3 px-4 bg-white border border-gray-300 rounded-lg has-[:checked]:border-blue-600 has-[:checked]:ring-1 has-[:checked]:ring-blue-500"
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
            >
              <input
                type="radio"
                name="role"
                value="comprador"
                checked={role === 'comprador'}
                onChange={() => setRole('comprador')}
                className="w-4 h-4 accent-[#0053f0]"
              />
              <span className="text-sm font-medium">Comprador</span>
            </label>
            <label
              className="flex-1 flex items-center gap-3 cursor-pointer py-3 px-4 bg-white border border-gray-300 rounded-lg has-[:checked]:border-blue-600 has-[:checked]:ring-1 has-[:checked]:ring-blue-500"
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
            >
              <input
                type="radio"
                name="role"
                value="vendedor"
                checked={role === 'vendedor'}
                onChange={() => setRole('vendedor')}
                className="w-4 h-4 accent-[#0053f0]"
              />
              <span className="text-sm font-medium">Vendedor</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full bg-[#0053f0] text-white py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-colors disabled:opacity-60"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {busy ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>
    </div>
  );
};

export default Register;
