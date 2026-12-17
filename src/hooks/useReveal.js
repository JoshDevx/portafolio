import { useEffect, useRef } from 'react';

/**
 * Añade la clase "is-visible" al elemento cuando entra en pantalla,
 * para animar su aparición con CSS (ver .reveal en global.css).
 * Si el usuario pide reducir el movimiento, se muestra sin animar.
 */
export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      element.classList.add('is-visible');
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
          observer.disconnect(); // solo se anima la primera vez
        }
      },
      // threshold 0 + margen: funciona también con secciones más altas que la pantalla
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
