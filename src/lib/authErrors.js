/** Traduce los errores de Supabase Auth a mensajes en español. */
export function translateAuthError(error) {
  const message = (error?.message || '').toLowerCase();

  if (message.includes('invalid login credentials')) return 'Correo o contraseña incorrectos.';
  if (message.includes('email not confirmed')) {
    return 'Aún no confirmas tu correo. Revisa tu bandeja de entrada.';
  }
  if (message.includes('already registered')) return 'Ya existe una cuenta con ese correo.';
  if (message.includes('password')) return 'La contraseña no cumple los requisitos de seguridad.';
  if (message.includes('rate limit')) return 'Demasiados intentos. Espera unos minutos.';
  if (message.includes('fetch')) return 'No hay conexión con el servidor. Inténtalo de nuevo.';
  return 'No se pudo completar la operación. Inténtalo de nuevo.';
}
