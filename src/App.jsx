/**
 * Componente raíz.
 * Etapa 1: solo comprueba que la base (variables, reset y tipografías) funciona.
 * En la etapa 2 se añadirán el header, la navegación, el main y el footer.
 */
export default function App() {
  return (
    <main className="container stage-check">
      <p className="eyebrow">Etapa 1 · Estructura</p>
      <h1 className="stage-check__title">Valentino Mendoza</h1>
      <p className="stage-check__text">
        La base del proyecto está lista: variables de color, tipografías y medidas en rem.
      </p>
    </main>
  );
}
