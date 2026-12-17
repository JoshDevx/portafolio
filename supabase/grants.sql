-- =====================================================================
-- Permisos de acceso a la API para las tablas del portafolio.
-- Los proyectos nuevos de Supabase ya no dan acceso automático a las
-- tablas creadas por SQL: sin esto, la web recibe "permission denied".
-- Las políticas RLS de schema.sql siguen decidiendo QUIÉN puede escribir.
-- Ejecutar en Supabase: SQL Editor -> New query -> Run (se puede repetir).
-- =====================================================================
grant usage on schema public to anon, authenticated;

grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

grant select on public.admins to authenticated;

grant execute on function public.is_admin() to anon, authenticated;
