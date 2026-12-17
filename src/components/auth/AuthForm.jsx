import { useState } from 'react';
import Notice from '../ui/Notice.jsx';

/**
 * Formulario de correo + contraseña reutilizado por login y registro.
 *
 * @param {string} submitLabel     Texto del botón.
 * @param {string} busyLabel       Texto del botón mientras se envía.
 * @param {string} passwordAutocomplete  'current-password' o 'new-password'.
 * @param {(email: string, password: string) => Promise<string|void>} onSubmit
 *        Debe lanzar Error si falla; si devuelve texto se muestra como éxito.
 */
export default function AuthForm({ submitLabel, busyLabel, passwordAutocomplete, onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setBusy(true);
    try {
      const message = await onSubmit(email.trim(), password);
      if (message) setSuccess(message);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <Notice type="error">{error}</Notice>
      <Notice type="success">{success}</Notice>

      <div className="field">
        <label htmlFor="auth-email" className="field__label">
          Correo electrónico
        </label>
        <input
          id="auth-email"
          type="email"
          className="field__input"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="auth-password" className="field__label">
          Contraseña
        </label>
        <input
          id="auth-password"
          type="password"
          className="field__input"
          autoComplete={passwordAutocomplete}
          minLength={6}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <span className="field__hint">Mínimo 6 caracteres.</span>
      </div>

      <button type="submit" className="btn btn--primary" disabled={busy}>
        {busy ? busyLabel : submitLabel}
      </button>
    </form>
  );
}
