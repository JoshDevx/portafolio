import { SITE } from '../../data/site.js';
import { Link } from '../../lib/router.jsx';
import './Footer.css';

/** Pie de página. El año se calcula para no tener que actualizarlo a mano. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__text">
          © {year} {SITE.name} · {SITE.location}
        </p>
        <Link to="/login" className="site-footer__link">
          Acceso administrador
        </Link>
      </div>
    </footer>
  );
}
