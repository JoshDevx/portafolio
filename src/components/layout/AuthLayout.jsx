import { Link } from '../../lib/router.jsx';
import { SITE } from '../../data/site.js';
import '../ui/Button.css';
import '../../styles/forms.css';
import './AuthLayout.css';

/** Diseño centrado para login, registro y páginas sueltas. */
export default function AuthLayout({ title, children }) {
  return (
    <div className="auth">
      <header className="auth__header">
        <Link to="/" className="site-header__brand auth__brand">
          {SITE.name}
        </Link>
      </header>

      <main className="auth__card">
        <h1 className="auth__title">{title}</h1>
        {children}
      </main>
    </div>
  );
}
