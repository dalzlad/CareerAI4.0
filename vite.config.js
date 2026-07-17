// vite.config.js
// -----------------------------------------------------------------------
// Este archivo configura Vite, la herramienta que compila y sirve
// nuestra aplicación React en modo desarrollo y producción.
// Usamos el plugin oficial de React para que Vite entienda JSX.
// -----------------------------------------------------------------------
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})
