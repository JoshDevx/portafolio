import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

/**
 * Estado de la sesión de Supabase.
 * - session: sesión actual o null
 * - isAdmin: true si el usuario está en la tabla `admins`
 * - loading: true mientras se comprueba la sesión
 */
export function useAuth() {
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return undefined;
    }

    async function applySession(newSession) {
      setSession(newSession);
      if (newSession) {
        // RLS solo deja ver la propia fila: si existe, es admin
        const { data } = await supabase
          .from('admins')
          .select('user_id')
          .eq('user_id', newSession.user.id)
          .maybeSingle();
        setIsAdmin(Boolean(data));
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    }

    supabase.auth.getSession().then(({ data }) => applySession(data.session));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      // Se difiere para no llamar a Supabase dentro del propio callback
      setTimeout(() => applySession(newSession), 0);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return { session, isAdmin, loading };
}
