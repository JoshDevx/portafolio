import { useEffect, useState } from 'react';

/**
 * Devuelve el id de la sección que ocupa la zona central de la pantalla
 * ("scroll spy"), para resaltar su enlace en la navegación.
 *
 * @param {string[]} ids  ids de las secciones a vigilar, en orden.
 */
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0 || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      // Una franja estrecha a media altura: solo una sección la cruza a la vez
      { rootMargin: '-45% 0px -50% 0px' },
    );

    sections.forEach((section) => observer.observe(section));

    // Arriba del todo (Hero) no hay ninguna sección del menú activa
    function clearAtTop() {
      if (window.scrollY < 100) setActiveId('');
    }
    window.addEventListener('scroll', clearAtTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', clearAtTop);
    };
  }, [ids]);

  return activeId;
}
