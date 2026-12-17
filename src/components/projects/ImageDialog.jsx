import { useEffect, useRef } from 'react';
import './ImageDialog.css';

/**
 * Visor de imágenes con <dialog> nativo: atrapa el foco, se cierra con Escape,
 * con el botón "Cerrar" o haciendo clic fuera de la imagen.
 *
 * @param {{src: string, alt: string} | null} image  Imagen a mostrar (null = cerrado).
 * @param {() => void} onClose
 */
export default function ImageDialog({ image, onClose }) {
  const dialogRef = useRef(null);

  // Abre o cierra el <dialog> según haya imagen seleccionada
  useEffect(() => {
    const dialog = dialogRef.current;
    if (image && !dialog.open) dialog.showModal();
    if (!image && dialog.open) dialog.close();
  }, [image]);

  // Un clic directamente sobre el <dialog> (no sobre su contenido) es un clic en el fondo
  function handleClick(event) {
    if (event.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="image-dialog"
      aria-label={image?.alt ?? 'Imagen ampliada'}
      onClose={onClose}
      onClick={handleClick}
    >
      {image && (
        <figure className="image-dialog__figure">
          <img src={image.src} alt={image.alt} className="image-dialog__img" />
          <figcaption className="image-dialog__caption">
            <span>{image.alt}</span>
            <button type="button" className="image-dialog__close" onClick={onClose}>
              Cerrar
            </button>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}
