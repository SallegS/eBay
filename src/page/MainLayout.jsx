import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../hooks/useAuth';
import CategoryMenu from './CategoryMenu';
import Footer from './Footer';

const MainLayout = ({ children }) => {
  const context = useApp();
  const { user, profile, signOut } = useAuth();
  const setSearchQuery = context?.setSearchQuery;
  const cart = context?.cart ?? [];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const displayName =
    profile?.full_name?.trim() || user?.email?.split('@')[0] || 'Usuario';

  const handleSearch = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const q = searchTerm.trim();
    if (q) {
      setSearchQuery?.(q);
      navigate(`/todaslascategorias?search=${encodeURIComponent(q)}`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: '100vh', backgroundColor: 'white' }}>
      
      {/* 1. BARRA SUPERIOR (LÍNEA QUITADA) */}
      <header style={{ position: 'relative', zIndex: 9999, backgroundColor: 'white' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          height: '36px', 
          padding: '0 1rem', 
          maxWidth: '1280px', 
          margin: '0 auto', 
          fontSize: '12px', 
          color: '#666',
          borderBottom: 'none' // Esto quita la línea superior que mencionas
        }}>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
            {user ? (
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((o) => !o)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#0654ba',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '2px 0',
                    font: 'inherit',
                    fontWeight: 600,
                  }}
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                >
                  {displayName}
                  <i
                    className="fi fi-rr-angle-small-down"
                    style={{
                      fontSize: '14px',
                      display: 'inline-block',
                      transform: userMenuOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.15s ease',
                    }}
                  />
                </button>
                {userMenuOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="Cerrar menú"
                      onClick={() => setUserMenuOpen(false)}
                      style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 9998,
                        background: 'transparent',
                        border: 'none',
                        cursor: 'default',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        marginTop: '6px',
                        minWidth: '200px',
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
                        zIndex: 9999,
                        padding: '6px 0',
                      }}
                    >
                      <Link
                        to="/perfil"
                        onClick={() => setUserMenuOpen(false)}
                        style={{
                          display: 'block',
                          padding: '10px 16px',
                          color: '#111',
                          textDecoration: 'none',
                          fontSize: '14px',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#f9fafb'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                      >
                        Mi perfil
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          signOut().catch(() => {});
                        }}
                        style={{
                          display: 'block',
                          width: '100%',
                          textAlign: 'left',
                          padding: '10px 16px',
                          color: '#b91c1c',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '14px',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                      >
                        Cerrar sesión
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <span>¡Hola! <Link to="/login" style={{ color: '#0654ba' }}>Inicia sesión</Link> o <Link to="/register" style={{ color: '#0654ba' }}>regístrate</Link></span>
            )}
            <Link to="/todaslascategorias" style={{ textDecoration: 'none', color: 'inherit' }}>ebay Ofertas</Link>
            <Link to="#" style={{ textDecoration: 'none', color: 'inherit' }}>Ayuda y contacto</Link>
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <Link to="/vender" style={{ textDecoration: 'none', color: 'inherit' }}>Vender</Link>
            <Link to="/favoritos" style={{ textDecoration: 'none', color: 'inherit' }}>Lista de favoritos</Link>
            <Link to="/pago" style={{ position: 'relative', color: 'inherit' }}>
              <i className="fi fi-rr-shopping-cart" style={{ fontSize: '18px' }}></i>
              {cart?.length > 0 && (
                <span style={{ position: 'absolute', top: '-8px', right: '-10px', backgroundColor: '#e01020', color: 'white', fontSize: '10px', borderRadius: '50%', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* 2. BARRA DE BÚSQUEDA (SIN LÍNEA) */}
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '15px 1rem', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link to="/">
            <img src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg" style={{ width: '110px' }} alt="ebay" />
          </Link>

          <button 
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsMenuOpen(!isMenuOpen); }}
            style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#555', background: 'none', border: 'none', cursor: 'pointer', width: '85px', textAlign: 'left' }}
          >
            Comprar por categoría <i className="fi fi-rr-angle-small-down"></i>
          </button>
          <CategoryMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

          <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', border: '2px solid #000', borderRadius: '25px', height: '44px', padding: '0 15px' }}>
              <i className="fi fi-rr-search" style={{ color: '#777', marginRight: '10px' }}></i>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                placeholder="Buscar artículos" 
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '16px' }}
              />
              <div style={{ width: '1px', height: '20px', backgroundColor: '#ddd', margin: '0 10px' }}></div>
              <Link to="/todaslascategorias" style={{ fontSize: '13px', color: '#666', textDecoration: 'none' }}>Todas las categorías</Link>
            </div>
            <button type="submit" style={{ backgroundColor: '#3665f3', color: 'white', padding: '0 40px', height: '44px', borderRadius: '25px', border: 'none', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}>
              Buscar
            </button>
          </form>
        </div>

        {/* 3. NAVEGACIÓN INFERIOR (CON LÍNEA ÚNICAMENTE ABAJO) */}
        <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '10px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem', display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
            <Link to="/todaslascategorias#ofertas" style={{ color: '#555', textDecoration: 'none' }}>Guardado</Link>
            <Link to="/todaslascategorias#tecnologia" style={{ color: '#555', textDecoration: 'none' }}>Tecnología</Link>
            <Link to="/todaslascategorias#motores" style={{ color: '#555', textDecoration: 'none' }}>Vehículos</Link>
            <Link to="/todaslascategorias#moda" style={{ color: '#555', textDecoration: 'none' }}>Moda</Link>
            <Link to="/todaslascategorias#coleccionables" style={{ color: '#555', textDecoration: 'none' }}>Coleccionables y arte</Link>
            <Link to="/todaslascategorias#deportes" style={{ color: '#555', textDecoration: 'none' }}>Deportes</Link>
            <Link to="/todaslascategorias#hogar" style={{ color: '#555', textDecoration: 'none' }}>Salud y belleza</Link>
            <Link to="/todaslascategorias#motores" style={{ color: '#555', textDecoration: 'none' }}>Equipo industrial</Link>
            <Link to="/todaslascategorias#hogar" style={{ color: '#555', textDecoration: 'none' }}>Hogar y jardín</Link>
            <Link to="/todaslascategorias#ofertas" style={{ color: '#555', textDecoration: 'none' }}>Ofertas</Link>
            <Link to="/vender" style={{ color: '#555', textDecoration: 'none' }}>Vender</Link>
          </div>
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {children}
      </main>

      <div style={{ flexShrink: 0, marginTop: 'auto' }}>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;