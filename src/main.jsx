// src/main.jsx
// -----------------------------------------------------------------------
// Punto de entrada de la aplicación React.
// Aquí "montamos" el componente principal <App /> dentro del
// <div id="root"> que definimos en index.html.
//
// React.StrictMode es una herramienta de desarrollo que ayuda a
// detectar problemas potenciales en el código (no afecta producción).
// -----------------------------------------------------------------------
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
