-- Respaldo: mismo bloque que puedes ejecutar en SQL Editor (Supabase Dashboard).
-- Genera IDs con gen_random_uuid() si tu tabla los define por defecto.
-- Ajusta si tu tabla usa nombres distintos o políticas RLS (insert puede requerir rol service).

truncate table public.products cascade;

insert into public.products (name, price, original_price, discount, category, image)
values
  ('MacBook Air M2 13"', 5200000, 5200000, 0, 'Tecnología', 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600'),
  ('iPad Air 5th Gen', 2900000, 2900000, 0, 'Tecnología', 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600'),
  ('Monitor Gaming 27" 144Hz', 1150000, 1150000, 0, 'Tecnología', 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600'),
  ('Teclado Mecánico RGB', 245000, 245000, 0, 'Tecnología', 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600');

-- El resto de filas ya están en tu base; vuelve a exportar desde Supabase o añade más INSERT aquí.
