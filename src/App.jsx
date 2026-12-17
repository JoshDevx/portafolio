import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Section from './components/ui/Section.jsx';

/**
 * Página pública. Las secciones se rellenan una a una en las próximas etapas;
 * por ahora solo existen sus anclas para probar la navegación.
 */
export default function App() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido" tabIndex={-1}>
        <Section id="inicio" eyebrow="Inicio" title="[CONTENIDO PRÓXIMA ETAPA]" />
        <Section id="sobre-mi" alt eyebrow="Sobre mí" title="[CONTENIDO PRÓXIMA ETAPA]" />
        <Section id="habilidades" eyebrow="Habilidades" title="[CONTENIDO PRÓXIMA ETAPA]" />
        <Section id="experiencia" alt eyebrow="Experiencia" title="[CONTENIDO PRÓXIMA ETAPA]" />
        <Section id="proyectos" eyebrow="Proyectos" title="[CONTENIDO PRÓXIMA ETAPA]" />
        <Section id="formacion" alt eyebrow="Formación" title="[CONTENIDO PRÓXIMA ETAPA]" />
        <Section id="contacto" eyebrow="Contacto" title="[CONTENIDO PRÓXIMA ETAPA]" />
      </main>

      <Footer />
    </>
  );
}
