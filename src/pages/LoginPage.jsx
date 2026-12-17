import AuthLayout from '../components/layout/AuthLayout.jsx';
import AuthForm from '../components/auth/AuthForm.jsx';
import { Link, navigate } from '../lib/router.jsx';
import { supabase } from '../lib/supabase.js';
import { translateAuthError } from '../lib/authErrors.js';

export default function LoginPage() {
  async function handleLogin(email, password) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(translateAuthError(error));
    navigate('/admin', { replace: true });
  }

  return (
    <AuthLayout title="Iniciar sesión">
      <p className="auth__text">Acceso al panel de administración de proyectos.</p>

      <AuthForm
        submitLabel="Entrar"
        busyLabel="Entrando…"
        passwordAutocomplete="current-password"
        onSubmit={handleLogin}
      />

      <p className="auth__switch">
        ¿No tienes cuenta? <Link to="/registro">Crear cuenta</Link>
      </p>
    </AuthLayout>
  );
}
