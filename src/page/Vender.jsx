import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabaseClient';

const CATEGORIES = [
  'Tecnología',
  'Moda',
  'Hogar y Jardín',
  'Motores',
  'Coleccionables',
  'Deportes',
  'Juguetes',
];

const BUCKET = 'product-images';

const Vender = () => {
  const { addProduct } = useApp();
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    storeName: '',
    name: '',
    price: '',
    category: 'Tecnología',
    image: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleAddPhotoClick = () => {
    fileRef.current?.click();
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      toast.error('No hay sesión activa.');
      return;
    }

    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    const path = `${user.id}/${crypto.randomUUID?.() ?? Date.now()}.${ext}`;

    setUploading(true);
    try {
      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(path, file, { cacheControl: '3600', upsert: false });
      if (error) throw error;
      const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
      setForm((prev) => ({ ...prev, image: pub.publicUrl }));
      toast.success('Imagen subida correctamente');
    } catch (err) {
      toast.error(err.message ?? 'No se pudo subir la imagen.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const priceNum = Number(form.price);
    if (!form.name.trim() || !Number.isFinite(priceNum) || priceNum <= 0) {
      toast.error('Completa nombre y un precio válido mayor a 0.');
      return;
    }
    if (!form.image.trim()) {
      toast.error('Sube una foto del producto.');
      return;
    }
    try {
      await addProduct({
        name: form.name.trim(),
        price: priceNum,
        category: form.category,
        image: form.image.trim(),
        storeName: form.storeName.trim(),
      });
      setSubmitted(true);
      setForm({
        storeName: '',
        name: '',
        price: '',
        category: form.category,
        image: '',
      });
      setTimeout(() => setSubmitted(false), 4000);
      toast.success('Producto publicado');
    } catch (err) {
      toast.error(err.message ?? 'No se pudo publicar.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-10 mt-10 bg-white border rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold mb-2 text-black text-center">
        Vender un artículo
      </h2>
      <p className="text-sm text-gray-600 text-center mb-8">
        Tu publicación aparecerá en el catálogo y en{' '}
        <Link
          to="/todaslascategorias"
          className="text-blue-600 hover:underline"
        >
          todas las categorías
        </Link>
        .
      </p>

      {submitted && (
        <div
          className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm text-center"
          role="status"
        >
          ¡Producto publicado! Ya está disponible para compradores.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
        style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre de tu tienda
          </label>
          <input
            className="w-full p-3 border rounded-lg outline-none focus:border-blue-500"
            placeholder="Ej. Tienda de Juan"
            value={form.storeName}
            onChange={handleChange('storeName')}
          />
        </div>
        <div>
          <label
            htmlFor="sell-name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nombre del artículo
          </label>
          <input
            id="sell-name"
            placeholder="Ej. Laptop 16GB RAM"
            className="w-full p-3 border rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            value={form.name}
            onChange={handleChange('name')}
            required
          />
        </div>

        <div>
          <label
            htmlFor="sell-price"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Precio (COP)
          </label>
          <input
            id="sell-price"
            type="number"
            min="1"
            step="1"
            placeholder="Ej. 250000"
            className="w-full p-3 border rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            value={form.price}
            onChange={handleChange('price')}
            required
          />
        </div>

        <div>
          <label
            htmlFor="sell-category"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Categoría
          </label>
          <select
            id="sell-category"
            className="w-full p-3 border rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white"
            value={form.category}
            onChange={handleChange('category')}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Los artículos con precio bajo 500.000 COP también aparecen en Ofertas.
          </p>
        </div>

        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">
            Foto del artículo
          </span>
          <div
            className="flex flex-col sm:flex-row sm:items-center gap-3"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}
          >
            <button
              type="button"
              onClick={handleAddPhotoClick}
              disabled={uploading}
              className="px-5 py-3 rounded-full border-2 border-[#0053f0] text-[#0053f0] font-bold text-sm hover:bg-blue-50 disabled:opacity-50"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {uploading ? 'Subiendo…' : 'Añadir foto'}
            </button>
            {form.image ? (
              <div
                className="flex items-center gap-3 flex-1 min-w-0"
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
              >
                <img
                  src={form.image}
                  alt="Vista previa"
                  className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                />
                <span className="text-xs text-gray-500 truncate">{form.image}</span>
              </div>
            ) : (
              <span className="text-sm text-gray-500">
                Sube una imagen (bucket público &quot;{BUCKET}&quot; en Supabase).
              </span>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="bg-[#0053f0] text-white p-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-colors"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          Publicar ahora
        </button>
      </form>
    </div>
  );
};

export default Vender;
