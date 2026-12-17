import Button from '../ui/Button.jsx';
import { HERO, SUMMARY, STATS } from '../../data/hero.js';
import './Hero.css';

/** Sección de inicio: presentación, resumen rápido y métricas. */
export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="inicio-titulo">
      <div className="container hero__grid">
        <div className="animate-in">
          <p className="hero__badge">{HERO.badge}</p>
          <h1 id="inicio-titulo" className="hero__title">
            {HERO.title}
          </h1>
          <p className="hero__text">{HERO.text}</p>

          <div className="hero__actions">
            {HERO.actions.map((action) => (
              <Button key={action.label} href={action.href} variant={action.variant}>
                {action.label}
              </Button>
            ))}
          </div>
        </div>

        <aside className="summary animate-in animate-in--delay" aria-labelledby="resumen-titulo">
          <h2 id="resumen-titulo" className="summary__title">
            Resumen en 30 segundos
          </h2>
          {/* Lista de pares etiqueta/valor: <dl> es la etiqueta semántica adecuada */}
          <dl className="summary__list">
            {SUMMARY.map((item) => (
              <div key={item.label}>
                <dt className="summary__label">{item.label}</dt>
                <dd className="summary__value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <ul className="container stats" aria-label="Logros en cifras">
        {STATS.map((stat) => (
          <li key={stat.value} className="stats__item lift">
            <p className="stats__value">{stat.value}</p>
            <p className="stats__label">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
