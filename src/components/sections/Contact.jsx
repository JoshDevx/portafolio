import Section from '../ui/Section.jsx';
import { CONTACT } from '../../data/contact.js';
import './Contact.css';

/** Sección "Contacto": bloque oscuro con llamada a la acción y enlaces. */
export default function Contact() {
  return (
    <Section id="contacto">
      <div className="contact">
        <div>
          <h2 id="contacto-titulo" className="contact__title">
            {CONTACT.title}
          </h2>
          <p className="contact__text">{CONTACT.cvUrl ? CONTACT.text : CONTACT.textWithoutCv}</p>
        </div>

        <ul className="contact__links">
          {CONTACT.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`contact__link${link.primary ? ' contact__link--primary' : ''}`}
                {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {link.label}
                {link.external && <span className="visually-hidden"> (se abre en una pestaña nueva)</span>}
              </a>
            </li>
          ))}
          {CONTACT.cvUrl && (
            <li>
              <a href={CONTACT.cvUrl} className="contact__link" download>
                Descargar CV (PDF)
              </a>
            </li>
          )}
        </ul>
      </div>
    </Section>
  );
}
