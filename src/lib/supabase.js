import { createClient } from '@supabase/supabase-js';

/**
 * Cliente único de Supabase para toda la app.
 * Las claves se leen de .env.local (ver .env.example). La clave publicable
 * es segura en el navegador: la seguridad real la dan las políticas RLS.
 */
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(url && key);

export const supabase = isSupabaseConfigured ? createClient(url, key) : null;
