-- Ejecutar en el SQL Editor de Supabase (ajusta políticas según tu proyecto).

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null default 'comprador' check (role in ('comprador', 'vendedor'))
);

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric not null,
  original_price numeric,
  discount integer default 0,
  category text not null,
  image text,
  store_name text,
  seller_id uuid references auth.users (id),
  created_at timestamptz default now()
);

alter table public.products enable row level security;

create policy "products_read_all"
  on public.products for select
  using (true);

create policy "products_insert_authenticated"
  on public.products for insert
  with check (auth.uid() is not null);

create policy "products_update_own"
  on public.products for update
  using (seller_id = auth.uid());

create policy "products_delete_own"
  on public.products for delete
  using (seller_id = auth.uid());

-- Perfil automático al registrarse (evita fallos si el email requiere confirmación)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'role', 'comprador')
  )
  on conflict (id) do update
    set full_name = excluded.full_name,
        role = excluded.role;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Storage: crea el bucket "product-images" como público en el panel.
-- Política de ejemplo para subidas autenticadas:
-- insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
-- create policy "product_images_upload_own" on storage.objects for insert to authenticated
--   with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);
