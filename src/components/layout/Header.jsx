import { SITE, NAV_LINKS } from '../../data/site.js';
import './Header.css';

/** Cabecera con el nombre (vuelve al inicio) y la navegación entre secciones. */
export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#inicio" className="site-header__brand">
          {SITE.name}
        </a>

        <nav aria-label="Principal">
          <ul className="site-nav">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="site-nav__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
