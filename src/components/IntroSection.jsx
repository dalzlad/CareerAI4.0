// src/components/IntroSection.jsx
// -----------------------------------------------------------------------
// Componente que explica brevemente, en lenguaje sencillo, qué es la
// Cuarta Revolución Industrial. Es contenido estático (no cambia),
// por eso no necesita props ni estado.
// -----------------------------------------------------------------------
export default function IntroSection() {
  return (
    <section className="intro-card">
      <h2>¿Qué es la Cuarta Revolución Industrial?</h2>
      <p>
        La <strong>Cuarta Revolución Industrial (Industria 4.0)</strong> es la
        transformación actual de la economía y el trabajo impulsada por la{' '}
        <strong>inteligencia artificial</strong>, la automatización, la
        robótica, el internet de las cosas (IoT) y el análisis masivo de
        datos (Big Data). Estas tecnologías están cambiando qué profesiones
        existen, qué habilidades se valoran y cómo se emprende un negocio.
        Esta herramienta te ayuda a construir un análisis personalizado con
        IA para orientar tu futuro profesional en este nuevo contexto.
      </p>
    </section>
  )
}
