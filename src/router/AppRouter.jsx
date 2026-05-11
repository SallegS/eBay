import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../page/MainLayout';
import Home from '../page/Home';
import TodasLasCategorias from '../page/TodasLasCategorias';
import Producto from '../page/Producto';
import Pago from '../page/Pago';
import VenderRoute from './VenderRoute';
import Favoritos from '../page/Favoritos';
import Login from '../page/Login';
import Register from '../page/Register';
import RegistroVendedor from '../page/RegistroVendedor';
import Perfil from '../page/Perfil';
export default function AppRouter() {
  return (
    <BrowserRouter>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
        }}
      >
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/todaslascategorias" element={<TodasLasCategorias />} />
          <Route path="/producto/:id" element={<Producto />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/pago" element={<Pago />} />
          <Route path="/vender" element={<VenderRoute />} />
          <Route path="/registro-vendedor" element={<RegistroVendedor />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </MainLayout>
      </div>
    </BrowserRouter>
  );
}