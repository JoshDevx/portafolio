import AuthLayout from '../components/layout/AuthLayout.jsx';
import AuthForm from '../components/auth/AuthForm.jsx';
import { Link, navigate } from '../lib/router.jsx';
import { supabase } from '../lib/supabase.js';
import { translateAuthError } from '../lib/authErrors.js';

export default function RegisterPage() {
  async function handleRegister(email, password) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/admin` },
    });
    if (error) throw new Error(translateAuthError(error));

    // Si Supabase no exige confirmar el correo, ya hay sesión: vamos al panel
    if (data.session) {
      navigate('/admin', { replace: true });
      return undefined;
    }
    return 'Cuenta creada. Revisa tu correo y pulsa el enlace de confirmación para entrar.';
  }

  return (
    <AuthLayout title="Crear cuenta">
      <p className="auth__text">
        Solo las cuentas autorizadas como administrador pueden editar los proyectos.
      </p>

      <AuthForm
        submitLabel="Crear cuenta"
        busyLabel="Creando cuenta…"
        passwordAutocomplete="new-password"
        onSubmit={handleRegister}
      />

      <p className="auth__switch">
        ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
      </p>
    </AuthLayout>
  );
}
