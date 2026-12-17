/**
 * Mensaje de feedback visible en la página (sustituye a alert()).
 * Los errores usan role="alert" para que los lectores de pantalla los anuncien.
 *
 * @param {'error'|'success'|'info'} type
 */
export default function Notice({ type = 'info', children }) {
  if (!children) return null;

  return (
    <p className={`notice notice--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  );
}
