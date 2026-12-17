import { useState } from 'react';
import { uploadProjectImage } from '../../services/projectsService.js';

const MAX_SIZE_MB = 2;

/**
 * Campo de imagen: permite pegar una URL o subir un archivo a Supabase Storage.
 * Al subir, rellena la URL automáticamente.
 */
export default function ImageField({ id, label, value, onChange, onError }) {
  const [uploading, setUploading] = useState(false);

  async function handleFile(event) {
    const file = event.target.files[0];
    event.target.value = ''; // permite volver a elegir el mismo archivo
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      onError('El archivo debe ser una imagen (JPG, PNG o WebP).');
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      onError(`La imagen pesa más de ${MAX_SIZE_MB} MB. Redúcela antes de subirla.`);
      return;
    }

    setUploading(true);
    try {
      onChange(await uploadProjectImage(file));
    } catch (err) {
      onError(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <input
        id={id}
        type="text"
        className="field__input"
        placeholder="https://… o /img/proyectos/…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      <div className="image-field__actions">
        <label className="btn btn--secondary btn--small image-field__upload">
          {uploading ? 'Subiendo…' : 'Subir imagen'}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="visually-hidden"
            onChange={handleFile}
            disabled={uploading}
          />
        </label>
        <span className="field__hint">JPG, PNG o WebP de hasta {MAX_SIZE_MB} MB.</span>
      </div>

      {value && <img src={value} alt="" className="image-field__preview" />}
    </div>
  );
}
