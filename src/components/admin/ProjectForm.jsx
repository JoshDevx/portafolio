import { useState } from 'react';
import ImageField from './ImageField.jsx';
import Notice from '../ui/Notice.jsx';

/** Valores de un proyecto nuevo. */
export const EMPTY_PROJECT = {
  slug: '',
  sort_order: 100,
  featured: false,
  wide: false,
  category: '',
  title: '',
  problem: '',
  data_used: '',
  process: '',
  result_label: 'Hallazgos',
  result: '',
  impact_value: '',
  impact_label: '',
  tools: '',
  image_url: '',
  image_alt: '',
  image_caption: '',
  extra_image_url: '',
  extra_image_label: '',
  extra_image_alt: '',
  flow: [],
};

/** Campos de texto del formulario, en orden. `rows` > 1 = textarea. */
const TEXT_FIELDS = [
  { name: 'title', label: 'Título', required: true },
  { name: 'category', label: 'Categoría', hint: 'Ej.: Power BI · DAX · Riego' },
  { name: 'impact_value', label: 'Cifra clave', hint: 'Se muestra grande en ámbar. Ej.: 103%' },
  { name: 'impact_label', label: 'Descripción de la cifra clave', hint: 'Ej.: de cumplimiento de riego en septiembre de 2026' },
  { name: 'problem', label: 'Problema de negocio', rows: 3 },
  { name: 'data_used', label: 'Datos usados', rows: 3 },
  { name: 'process', label: 'Proceso', rows: 3 },
  { name: 'result_label', label: 'Título del resultado', hint: '"Hallazgos" o "Resultado"' },
  { name: 'result', label: 'Hallazgos / resultado', rows: 3 },
  { name: 'tools', label: 'Herramientas', hint: 'Separadas por comas.' },
];

/** "Nombre | detalle" por línea  <->  [{ name, detail }] */
function flowToText(flow = []) {
  return flow.map((step) => `${step.name} | ${step.detail}`).join('\n');
}

function textToFlow(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, ...rest] = line.split('|');
      return { name: name.trim(), detail: rest.join('|').trim() };
    });
}

/** Convierte un título en un identificador para la URL: "Mi Proyecto" -> "mi-proyecto". */
function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

/**
 * Formulario de creación y edición de proyectos.
 *
 * @param {object}   initialValues  Proyecto a editar (o EMPTY_PROJECT).
 * @param {(values: object) => Promise<void>} onSubmit
 * @param {() => void} onCancel
 */
export default function ProjectForm({ initialValues, onSubmit, onCancel }) {
  const isEditing = Boolean(initialValues.id);
  const [values, setValues] = useState(initialValues);
  const [flowText, setFlowText] = useState(flowToText(initialValues.flow));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function setField(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!values.title.trim()) {
      setError('El título es obligatorio.');
      return;
    }
    if (values.image_url && !values.image_alt.trim()) {
      setError('Añade un texto alternativo para la imagen principal (accesibilidad).');
      return;
    }

    // Quita columnas que no se deben enviar (las gestiona la base de datos)
    const { id, created_at, updated_at, ...payload } = values;
    payload.slug = slugify(values.slug || values.title);
    payload.sort_order = Number(values.sort_order) || 0;
    payload.flow = textToFlow(flowText);

    setSaving(true);
    try {
      await onSubmit(payload);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="form project-form" onSubmit={handleSubmit}>
      <Notice type="error">{error}</Notice>

      <fieldset className="project-form__group">
        <legend className="project-form__legend">Contenido</legend>

        {TEXT_FIELDS.map((field) => {
          const id = `project-${field.name}`;
          const common = {
            id,
            className: 'field__input',
            value: values[field.name],
            required: field.required,
            onChange: (event) => setField(field.name, event.target.value),
          };
          return (
            <div key={field.name} className="field">
              <label htmlFor={id} className="field__label">
                {field.label}
                {field.required && ' *'}
              </label>
              {field.rows ? <textarea rows={field.rows} {...common} /> : <input type="text" {...common} />}
              {field.hint && <span className="field__hint">{field.hint}</span>}
            </div>
          );
        })}
      </fieldset>

      <fieldset className="project-form__group">
        <legend className="project-form__legend">Imágenes</legend>

        <ImageField
          id="project-image_url"
          label="Imagen principal"
          value={values.image_url}
          onChange={(url) => setField('image_url', url)}
          onError={setError}
        />
        <div className="field">
          <label htmlFor="project-image_alt" className="field__label">
            Texto alternativo de la imagen
          </label>
          <input
            id="project-image_alt"
            type="text"
            className="field__input"
            value={values.image_alt}
            onChange={(event) => setField('image_alt', event.target.value)}
          />
          <span className="field__hint">Describe lo que muestra la captura.</span>
        </div>
        <div className="field">
          <label htmlFor="project-image_caption" className="field__label">
            Pie de imagen (solo proyecto destacado)
          </label>
          <input
            id="project-image_caption"
            type="text"
            className="field__input"
            value={values.image_caption}
            onChange={(event) => setField('image_caption', event.target.value)}
          />
        </div>

        <ImageField
          id="project-extra_image_url"
          label="Imagen adicional (opcional)"
          value={values.extra_image_url}
          onChange={(url) => setField('extra_image_url', url)}
          onError={setError}
        />
        <div className="field">
          <label htmlFor="project-extra_image_label" className="field__label">
            Texto del enlace a la imagen adicional
          </label>
          <input
            id="project-extra_image_label"
            type="text"
            className="field__input"
            placeholder="Ver pantalla de inicio"
            value={values.extra_image_label}
            onChange={(event) => setField('extra_image_label', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="project-extra_image_alt" className="field__label">
            Texto alternativo de la imagen adicional
          </label>
          <input
            id="project-extra_image_alt"
            type="text"
            className="field__input"
            value={values.extra_image_alt}
            onChange={(event) => setField('extra_image_alt', event.target.value)}
          />
        </div>
      </fieldset>

      <fieldset className="project-form__group">
        <legend className="project-form__legend">Presentación</legend>

        <div className="field field--check">
          <input
            id="project-featured"
            type="checkbox"
            checked={values.featured}
            onChange={(event) => setField('featured', event.target.checked)}
          />
          <label htmlFor="project-featured" className="field__label">
            Proyecto destacado (aparece primero y en grande)
          </label>
        </div>
        <div className="field field--check">
          <input
            id="project-wide"
            type="checkbox"
            checked={values.wide}
            onChange={(event) => setField('wide', event.target.checked)}
          />
          <label htmlFor="project-wide" className="field__label">
            Ocupar todo el ancho de la grilla
          </label>
        </div>

        <div className="field">
          <label htmlFor="project-flow" className="field__label">
            Flujo de datos (solo proyecto destacado)
          </label>
          <textarea
            id="project-flow"
            rows={4}
            className="field__input"
            placeholder={'Microsoft Forms | El campo registra\nPower BI | Los muestra'}
            value={flowText}
            onChange={(event) => setFlowText(event.target.value)}
          />
          <span className="field__hint">Un paso por línea: nombre | descripción.</span>
        </div>

        <div className="project-form__row">
          <div className="field">
            <label htmlFor="project-sort_order" className="field__label">
              Orden
            </label>
            <input
              id="project-sort_order"
              type="number"
              className="field__input"
              value={values.sort_order}
              onChange={(event) => setField('sort_order', event.target.value)}
            />
            <span className="field__hint">Menor número = aparece antes.</span>
          </div>
          <div className="field">
            <label htmlFor="project-slug" className="field__label">
              Identificador (slug)
            </label>
            <input
              id="project-slug"
              type="text"
              className="field__input"
              placeholder="se genera desde el título"
              value={values.slug}
              onChange={(event) => setField('slug', event.target.value)}
            />
          </div>
        </div>
      </fieldset>

      <div className="project-form__actions">
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? 'Guardando…' : isEditing ? 'Guardar cambios' : 'Crear proyecto'}
        </button>
        <button type="button" className="btn btn--secondary" onClick={onCancel} disabled={saving}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
