-- =====================================================================
-- Convierte tu usuario en administrador.
-- 1. Regístrate primero en /registro (y confirma el correo si Supabase lo pide).
-- 2. Cambia el correo de abajo por el que usaste al registrarte.
-- 3. Ejecuta este archivo en Supabase: SQL Editor -> New query -> Run.
-- =====================================================================
insert into public.admins (user_id)
select id from auth.users where email = 'TU_CORREO@ejemplo.com'
on conflict (user_id) do nothing;

-- Comprobación: debe devolver una fila con tu correo
select u.email from public.admins a join auth.users u on u.id = a.user_id;
