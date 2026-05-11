import React from 'react';
import { useNavigate } from 'react-router-dom';

const CategoryMenu = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  if (!isOpen) return null;

  const categories = [
    {
      id: 'ofertas',
      title: 'Ofertas',
      subs: ['Menos de 500.000 COP', 'Flash deals'],
    },
    {
      id: 'tecnologia',
      title: 'Tecnología',
      subs: ['Celulares', 'Laptops', 'Audio'],
    },
    {
      id: 'moda',
      title: 'Moda',
      subs: ['Zapatos', 'Relojes', 'Ropa'],
    },
    {
      id: 'hogar',
      title: 'Hogar y Jardín',
      subs: ['Muebles', 'Decoración'],
    },
    {
      id: 'motores',
      title: 'Motores',
      subs: ['Repuestos', 'Motos'],
    },
    {
      id: 'coleccionables',
      title: 'Coleccionables',
      subs: ['Vintage', 'Edición limitada'],
    },
    {
      id: 'deportes',
      title: 'Deportes',
      subs: ['Fitness', 'Aire libre'],
    },
    {
      id: 'juguetes',
      title: 'Juguetes',
      subs: ['Construcción', 'Juegos de mesa'],
    },
  ];

  const goToCategory = (sectionId) => {
    navigate(`/todaslascategorias#${sectionId}`);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/10"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute top-full left-0 mt-2 w-[min(90vw,720px)] max-h-[80vh] overflow-y-auto bg-white border shadow-2xl z-50 p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div key={cat.id}>
            <button
              type="button"
              onClick={() => goToCategory(cat.id)}
              className="w-full text-left font-bold text-gray-900 border-b pb-1 mb-2 hover:text-blue-600 hover:underline cursor-pointer"
            >
              {cat.title}
            </button>
            <ul className="space-y-1">
              {cat.subs.map((sub) => (
                <li key={sub}>
                  <button
                    type="button"
                    onClick={() => goToCategory(cat.id)}
                    className="text-sm text-gray-600 hover:text-blue-600 hover:underline cursor-pointer text-left w-full"
                  >
                    {sub}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export default CategoryMenu;
