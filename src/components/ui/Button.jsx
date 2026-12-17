import './Button.css';

/**
 * Enlace con aspecto de botón (en el diseño todos los botones son enlaces).
 *
 * @param {'primary'|'secondary'} variant  Estilo del botón.
 * @param {string} href                    Destino del enlace.
 */
export default function Button({ variant = 'primary', href, children, ...props }) {
  return (
    <a href={href} className={`btn btn--${variant}`} {...props}>
      {children}
    </a>
  );
}
