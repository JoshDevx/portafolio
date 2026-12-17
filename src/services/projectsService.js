import { supabase } from '../lib/supabase.js';

/**
 * Acceso a la tabla `projects` y al bucket `project-images`.
 * Todas las funciones lanzan un Error con mensaje en español si algo falla.
 */
const TABLE = 'projects';
const BUCKET = 'project-images';

function ensureClient() {
  if (!supabase) throw new Error('Supabase no está configurado (revisa .env.local).');
}

function fail(error, message) {
  console.error(error);
  throw new Error(message);
}

export async function listProjects() {
  ensureClient();
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) fail(error, 'No se pudieron cargar los proyectos.');
  return data;
}

export async function createProject(project) {
  ensureClient();
  const { data, error } = await supabase.from(TABLE).insert(project).select().single();
  if (error) fail(error, describeWriteError(error, 'crear'));
  return data;
}

export async function updateProject(id, changes) {
  ensureClient();
  const { data, error } = await supabase
    .from(TABLE)
    .update(changes)
    .eq('id', id)
    .select()
    .single();
  if (error) fail(error, describeWriteError(error, 'guardar'));
  return data;
}

export async function deleteProject(id) {
  ensureClient();
  const { error, count } = await supabase.from(TABLE).delete({ count: 'exact' }).eq('id', id);
  if (error) fail(error, describeWriteError(error, 'eliminar'));
  if (count === 0) throw new Error('No tienes permiso para eliminar este proyecto.');
}

/** Sube una imagen al bucket y devuelve su URL pública. */
export async function uploadProjectImage(file) {
  ensureClient();
  const extension = file.name.split('.').pop().toLowerCase();
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: '31536000',
    contentType: file.type,
  });
  if (error) fail(error, 'No se pudo subir la imagen. ¿Tu usuario es administrador?');

  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Traduce los errores más comunes a mensajes útiles. */
function describeWriteError(error, action) {
  if (error.code === '23505') return 'Ya existe un proyecto con ese identificador (slug).';
  if (error.code === '42501' || error.code === 'PGRST116') {
    return `No tienes permiso para ${action} proyectos.`;
  }
  return `No se pudo ${action} el proyecto. Inténtalo de nuevo.`;
}
