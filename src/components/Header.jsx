// src/components/Header.jsx
// -----------------------------------------------------------------------
// Componente simple y "presentacional": solo muestra el título de la
// aplicación y un subtítulo. No maneja ningún estado ni lógica.
// -----------------------------------------------------------------------
export default function Header() {
  return (
    <header className="header">
      <div className="header-badge">🤖 Industria 4.0</div>
      <h1 className="header-title">Career AI 4.0</h1>
      <p className="header-subtitle">
        Orientación profesional inteligente para la era de la automatización
      </p>
    </header>
  )
}
