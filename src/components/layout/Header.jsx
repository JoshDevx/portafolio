import { useEffect, useRef } from 'react';
import { SITE, NAV_LINKS } from '../../data/site.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import './Header.css';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

/**
 * Cabecera fija con el nombre (vuelve al inicio) y la navegación entre secciones.
 * Resalta la sección visible y publica su altura en --header-height para que
 * las anclas no queden tapadas (ver scroll-margin-top en global.css).
 */
export default function Header() {
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const activeId = useActiveSection(SECTION_IDS);

  // En móvil el menú se desliza en horizontal: mantiene visible el enlace activo
  useEffect(() => {
    const nav = navRef.current;
    const link = nav.querySelector('[aria-current]');
    if (!link || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 3, behavior: 'smooth' });
  }, [activeId]);

  useEffect(() => {
    const header = headerRef.current;
    const updateHeight = () =>
      document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="site-header">
      <div className="container site-header__inner">
        <a href="#inicio" className="site-header__brand">
          {SITE.name}
        </a>

        <nav ref={navRef} aria-label="Principal" className="site-nav-wrapper">
          <ul className="site-nav">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="site-nav__link"
                  aria-current={activeId === link.id ? 'location' : undefined}
                >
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
