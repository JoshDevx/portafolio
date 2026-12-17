-- =====================================================================
-- Portafolio Valentino Mendoza · Esquema de Supabase
-- Ejecutar UNA vez en Supabase: SQL Editor -> New query -> pegar -> Run.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Administradores
--    Solo los usuarios de esta tabla pueden crear, editar o borrar.
--    Cualquiera puede registrarse, pero no podrá modificar nada.
-- ---------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- Cada usuario solo puede ver si él mismo es admin (lo usa el panel)
drop policy if exists "Ver mi propio registro de admin" on public.admins;
create policy "Ver mi propio registro de admin"
  on public.admins for select
  to authenticated
  using (user_id = auth.uid());

-- Función auxiliar usada por las políticas
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------------
-- 2. Proyectos
--    Los nombres de columna coinciden con src/data/projects.js
-- ---------------------------------------------------------------------
create table if not exists public.projects (
  id                uuid primary key default gen_random_uuid(),
  slug              text unique not null,
  sort_order        integer not null default 0,
  featured          boolean not null default false,
  wide              boolean not null default false,
  category          text not null default '',
  title             text not null,
  problem           text not null default '',
  data_used         text not null default '',
  process           text not null default '',
  result_label      text not null default 'Hallazgos',
  result            text not null default '',
  impact_value      text not null default '',
  impact_label      text not null default '',
  tools             text not null default '',
  image_url         text not null default '',
  image_alt         text not null default '',
  image_caption     text not null default '',
  extra_image_url   text not null default '',
  extra_image_label text not null default '',
  extra_image_alt   text not null default '',
  flow              jsonb not null default '[]'::jsonb,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Lectura pública de proyectos" on public.projects;
create policy "Lectura pública de proyectos"
  on public.projects for select
  to anon, authenticated
  using (true);

drop policy if exists "Solo admin crea proyectos" on public.projects;
create policy "Solo admin crea proyectos"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Solo admin edita proyectos" on public.projects;
create policy "Solo admin edita proyectos"
  on public.projects for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Solo admin borra proyectos" on public.projects;
create policy "Solo admin borra proyectos"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- Mantiene updated_at al día
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_touch_updated_at on public.projects;
create trigger projects_touch_updated_at
  before update on public.projects
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------
-- 3. Permisos de la API (los proyectos nuevos de Supabase no los dan solos)
-- ---------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------
-- 4. Imágenes de proyectos (Storage)
--    Bucket público para lectura; solo admin sube, cambia o borra.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "Lectura pública de imágenes" on storage.objects;
create policy "Lectura pública de imágenes"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'project-images');

drop policy if exists "Solo admin sube imágenes" on storage.objects;
create policy "Solo admin sube imágenes"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-images' and public.is_admin());

drop policy if exists "Solo admin cambia imágenes" on storage.objects;
create policy "Solo admin cambia imágenes"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-images' and public.is_admin());

drop policy if exists "Solo admin borra imágenes" on storage.objects;
create policy "Solo admin borra imágenes"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-images' and public.is_admin());
