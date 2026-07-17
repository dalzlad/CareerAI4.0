# Career AI 4.0

Aplicación web muy sencilla en React (con Vite) para generar, a partir de un
formulario de perfil, un **prompt** listo para pegar en ChatGPT y recibir
orientación profesional en el contexto de la Cuarta Revolución Industrial.

No usa backend, base de datos, API Key ni autenticación: todo el "análisis"
lo hace ChatGPT cuando el usuario pega el prompt manualmente en
https://chatgpt.com.

## Estructura del proyecto

```
career-ai-4.0/
├── package.json          Dependencias y scripts (npm run dev / build)
├── vite.config.js        Configuración de Vite + plugin de React
├── index.html            Único archivo HTML (punto de montaje de React)
└── src/
    ├── main.jsx           Punto de entrada: monta <App /> en el DOM
    ├── App.jsx            Componente raíz: guarda el estado y arma la página
    ├── App.css            Todos los estilos de la aplicación (CSS puro)
    ├── components/
    │   ├── Header.jsx         Título "Career AI 4.0" y subtítulo
    │   ├── IntroSection.jsx   Explicación de la Cuarta Revolución Industrial
    │   ├── ProfileForm.jsx    Formulario con los 8 campos del perfil
    │   └── PromptResult.jsx   Muestra el prompt + botones Copiar / Abrir ChatGPT
    └── utils/
        └── promptBuilder.js   Función buildPrompt(): arma el texto del prompt
```

## Cómo ejecutar el proyecto

1. Asegúrate de tener [Node.js](https://nodejs.org) instalado (versión 18 o
   superior).
2. Abre una terminal dentro de la carpeta `career-ai-4.0`.
3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abre en el navegador la dirección que aparece en la terminal (normalmente
   `http://localhost:5173`).

## Cómo generar una versión de producción (opcional)

```bash
npm run build
```

Esto genera una carpeta `dist/` con los archivos estáticos listos para
subir a cualquier hosting (Netlify, Vercel, GitHub Pages, etc.), ya que no
requiere backend ni servidor especial.

## Flujo de uso

1. El usuario completa el formulario (nombre, edad, nivel educativo,
   habilidades, intereses, personalidad, experiencia y capital para
   emprender).
2. Al hacer clic en **"Generar análisis"**, la app construye automáticamente
   un prompt redactado en `src/utils/promptBuilder.js`.
3. El prompt aparece en un cuadro de texto de solo lectura.
4. El usuario puede:
   - Hacer clic en **"Copiar prompt"** para copiarlo al portapapeles.
   - Hacer clic en **"Abrir ChatGPT"** para abrir https://chatgpt.com en una
     pestaña nueva y pegar el prompt manualmente.
