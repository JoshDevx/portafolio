import { useEffect, useState } from 'react';

/**
 * Enrutador mínimo sin dependencias, basado en la History API.
 * La parte pública sigue usando anclas (#proyectos...) dentro de "/".
 */
const NAVIGATION_EVENT = 'app:navigate';

/** Cambia de página sin recargar. */
export function navigate(path, { replace = false } = {}) {
  if (replace) window.history.replaceState(null, '', path);
  else window.history.pushState(null, '', path);
  window.dispatchEvent(new Event(NAVIGATION_EVENT));
  window.scrollTo(0, 0);
}

/** Devuelve la ruta actual y se actualiza al navegar (incluye atrás/adelante). */
export function usePath() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    window.addEventListener(NAVIGATION_EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAVIGATION_EVENT, update);
    };
  }, []);

  return path;
}

/** Enlace interno: un <a> normal que navega sin recargar la página. */
export function Link({ to, children, ...props }) {
  function handleClick(event) {
    // Respeta Ctrl/Cmd + clic (abrir en pestaña nueva)
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  }

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
