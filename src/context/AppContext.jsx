import React, {
  createContext,
  useState,
  useContext,
  useMemo,
  useCallback,
  useEffect,
} from 'react';
import { supabase } from '../lib/supabaseClient';

const AppStateContext = createContext(null);

const FAVORITES_STORAGE_KEY = 'ebay_favorites_v1';

/**
 * Mapea una fila de `public.products` a estado React.
 * Columnas esperadas en BD: name, price, original_price, discount, category, image
 * (y opcionales: id, store_name, seller_id).
 */
export function mapProductRow(row) {
  const name = row.name ?? '';
  const price = Number(row.price) || 0;
  const opRaw = row.original_price;
  const originalPrice =
    opRaw != null && opRaw !== '' ? Number(opRaw) : price;
  let discount = row.discount != null ? Number(row.discount) : 0;
  if (
    !discount &&
    originalPrice > price &&
    originalPrice > 0
  ) {
    discount = Math.round(((originalPrice - price) / originalPrice) * 100);
  }
  const category = row.category ?? '';
  const image = row.image ?? '';

  return {
    id: row.id,
    name,
    price,
    originalPrice,
    discount,
    category,
    image,
    storeName: row.store_name ?? '',
    sellerId: row.seller_id ?? null,
  };
}

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [favoritesStorageReady, setFavoritesStorageReady] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState(null);

  const loadProducts = useCallback(async () => {
    setProductsLoading(true);
    setProductsError(null);
    try {
      const { data, error } = await supabase.from('products').select('*');
      if (error) {
        setProductsError(error.message);
        setProducts([]);
        return;
      }
      const rows = Array.isArray(data) ? data : [];
      setProducts(rows.map(mapProductRow));
    } catch (e) {
      setProductsError(e?.message ?? 'Error al cargar productos');
      setProducts([]);
    } finally {
      setProductsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) {
          setFavorites(parsed);
        }
      }
    } catch (e) {
    }
    setFavoritesStorageReady(true);
  }, []);

  useEffect(() => {
    if (!favoritesStorageReady) return;
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
    }
  }, [favorites, favoritesStorageReady]);

  useEffect(() => {
    if (!products.length) return;
    setFavorites((prev) => {
      if (!prev.length) return prev;
      return prev.map((f) => {
        const fresh = products.find((p) => p.id === f.id);
        return fresh ? { ...f, ...fresh } : f;
      });
    });
  }, [products]);

  const productsFilteredBySearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name?.toLowerCase().includes(q));
  }, [products, searchQuery]);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const idx = prev.findIndex((line) => line.id === product.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: (next[idx].quantity || 1) + 1 };
        return next;
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((line) => line.id !== productId));
  }, []);

  const updateCartQuantity = useCallback(
    (productId, quantity) => {
      const q = Math.max(0, Math.floor(Number(quantity)));
      if (q === 0) {
        removeFromCart(productId);
        return;
      }
      setCart((prev) =>
        prev.map((line) =>
          line.id === productId ? { ...line, quantity: q } : line
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleFavorite = useCallback((product) => {
    setFavorites((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  }, []);

  const isFavorite = useCallback(
    (productId) => favorites.some((p) => p.id === productId),
    [favorites]
  );

  const addProduct = useCallback(async (newProduct) => {
    const priceNum = Number(newProduct.price);
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      throw new Error('Precio inválido');
    }
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const row = {
      name: newProduct.name.trim(),
      price: priceNum,
      category: newProduct.category,
      image: newProduct.image,
      store_name: newProduct.storeName?.trim() || null,
      seller_id: user?.id ?? null,
      original_price:
        newProduct.originalPrice != null
          ? Number(newProduct.originalPrice)
          : priceNum,
      discount:
        newProduct.discount != null ? Number(newProduct.discount) : 0,
    };

    const { data, error } = await supabase
      .from('products')
      .insert(row)
      .select()
      .single();

    if (error) throw error;
    const mapped = mapProductRow(data);
    setProducts((prev) => [mapped, ...prev]);
    return mapped;
  }, []);

  const cartItemCount = useMemo(
    () => cart.reduce((acc, line) => acc + (line.quantity || 1), 0),
    [cart]
  );
  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (acc, line) => acc + Number(line.price || 0) * (line.quantity || 1),
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      favorites,
      products,
      productsFilteredBySearch,
      productsLoading,
      productsError,
      searchQuery,
      setSearchQuery,
      refreshProducts: loadProducts,
      cartItemCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleFavorite,
      isFavorite,
      addProduct,
    }),
    [
      cart,
      favorites,
      products,
      productsFilteredBySearch,
      productsLoading,
      productsError,
      searchQuery,
      loadProducts,
      cartItemCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleFavorite,
      isFavorite,
      addProduct,
    ]
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppStateContext);
  return ctx;
}
