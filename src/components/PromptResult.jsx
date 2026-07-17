import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { consultarIA } from "../services/groq";

export default function PromptResult({ pdfText }) {

  const [respuesta, setRespuesta] = useState("");
  const [cargando, setCargando] = useState(true);

  // Evita que React (StrictMode) haga dos llamadas en desarrollo
  const ejecutado = useRef(false);

  useEffect(() => {

    if (!pdfText) return;

    if (ejecutado.current) return;

    ejecutado.current = true;

    async function analizar() {

      try {

        // Limitar el tamaño del texto para no exceder tokens
        const texto = pdfText.substring(0, 12000);

        const prompt = `
Actúa como un experto en orientación vocacional y profesional especializado en:

- Inteligencia Artificial
- Industria 4.0
- Automatización
- Robótica
- Big Data
- Internet de las Cosas
- Ciberseguridad
- Desarrollo de Software
- Ciencia de Datos

Voy a darte el contenido de una hoja de vida.

Analízala cuidadosamente.

Genera un informe organizado con los siguientes apartados:

# Resumen del perfil

# Fortalezas

# Debilidades

# Competencias técnicas

# Competencias blandas

# Profesiones recomendadas

# Emprendimientos recomendados

# Tecnologías que debería aprender

# Competencias de Industria 4.0

# Habilidades que debe fortalecer

# Ruta de aprendizaje

# Cursos sugeridos

# Salario estimado

# Conclusión

No inventes información.

Si algún dato no aparece en la hoja de vida indícalo claramente.

Hoja de vida:

${texto}
`;

        const resultado = await consultarIA(prompt);

        setRespuesta(resultado);

      } catch (error) {

        console.error(error);

        setRespuesta(
          "❌ No fue posible analizar la hoja de vida.\n\nVerifica la API Key de Groq y que tengas cuota disponible."
        );

      } finally {

        setCargando(false);

      }

    }

    analizar();

  }, [pdfText]);

  return (
    <section className="card">

      <h2>Resultado del análisis</h2>

      {cargando ? (

        <h3>Analizando hoja de vida...</h3>

      ) : (

        <div
          className="resultado"
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            lineHeight: 1.8
          }}
        >
          <ReactMarkdown>
            {respuesta}
          </ReactMarkdown>
        </div>

      )}

    </section>
  );

}