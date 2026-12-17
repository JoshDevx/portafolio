import { Link } from '../lib/router.jsx';
import AuthLayout from '../components/layout/AuthLayout.jsx';

export default function NotFoundPage() {
  return (
    <AuthLayout title="Página no encontrada">
      <p className="auth__text">La dirección que buscas no existe.</p>
      <Link to="/" className="btn btn--primary">
        Volver al portafolio
      </Link>
    </AuthLayout>
  );
}
