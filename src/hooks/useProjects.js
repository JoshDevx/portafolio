import { useEffect, useState } from 'react';
import { isSupabaseConfigured } from '../lib/supabase.js';
import { listProjects } from '../services/projectsService.js';
import { PROJECTS as LOCAL_PROJECTS } from '../data/projects.js';

/**
 * Proyectos para la parte pública.
 * Se leen de Supabase; si no está configurado o falla, se usan los datos
 * locales de src/data/projects.js para que la sección nunca quede vacía.
 */
export function useProjects() {
  const [projects, setProjects] = useState(isSupabaseConfigured ? [] : LOCAL_PROJECTS);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let active = true;
    listProjects()
      .then((data) => active && setProjects(data))
      .catch(() => active && setProjects(LOCAL_PROJECTS))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  return { projects, loading };
}
