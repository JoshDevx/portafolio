/**
 * Imagen que se amplía al hacer clic.
 * Es un enlace a la imagen original (funciona aunque falle JavaScript);
 * con JavaScript se intercepta el clic y se abre el visor (ImageDialog).
 */
export default function ZoomableImage({ src, alt, className = '', onZoom, cover = false }) {
  function handleClick(event) {
    event.preventDefault();
    onZoom({ src, alt });
  }

  return (
    <a href={src} className={`zoomable ${className}`} onClick={handleClick}>
      <img
        src={src}
        alt={alt}
        width="1400"
        height="788"
        loading="lazy"
        decoding="async"
        className={`zoomable__img${cover ? ' zoomable__img--cover' : ''}`}
      />
      <span className="visually-hidden">(ampliar imagen)</span>
    </a>
  );
}
