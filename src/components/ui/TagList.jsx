import './TagList.css';

/** Lista de etiquetas tipo "píldora" (chips) del diseño. */
export default function TagList({ tags, label }) {
  return (
    <ul className="tag-list" aria-label={label}>
      {tags.map((tag) => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
    </ul>
  );
}
