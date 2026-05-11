/**
 * Punto único de cliente Supabase (Vite exige prefijo VITE_ en variables).
 * URL: solo el host del proyecto, sin /rest/v1 ni barra final.
 */
import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL ?? '';
const supabaseUrl = rawUrl.replace(/\/+$/, '').replace(/\/rest\/v1\/?$/i, '');
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();


export const supabase = createClient(supabaseUrl || '', supabaseAnonKey);
