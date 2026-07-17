// src/utils/promptBuilder.js
// -----------------------------------------------------------------------
// Este archivo contiene UNA sola función: buildPrompt().
// Su trabajo es tomar los datos del formulario (un objeto JavaScript)
// y devolver un texto (string) largo y bien redactado, listo para
// pegarlo en ChatGPT.
//
// Separar esta lógica en su propio archivo (en vez de escribirla
// dentro del componente del formulario) tiene una ventaja: si algún
// día queremos cambiar la forma en la que se redacta el prompt,
// solo tocamos este archivo, sin tocar la interfaz.
// -----------------------------------------------------------------------

/**
 * Construye el prompt para ChatGPT a partir de los datos del perfil.
 * @param {Object} datos - Datos ingresados por el usuario en el formulario.
 * @param {string} datos.nombre
 * @param {string} datos.edad
 * @param {string} datos.nivelEducativo
 * @param {string} datos.habilidades
 * @param {string} datos.intereses
 * @param {string} datos.personalidad
 * @param {string} datos.experiencia
 * @param {string} datos.capital
 * @returns {string} El prompt final, listo para copiar o pegar en ChatGPT.
 */
export function buildPrompt(datos) {
  const {
    nombre,
    edad,
    nivelEducativo,
    habilidades,
    intereses,
    personalidad,
    experiencia,
    capital,
  } = datos

  // Usamos un "template literal" (comillas invertidas ``) porque nos
  // permite escribir texto en varias líneas de forma clara y además
  // insertar variables directamente con la sintaxis ${variable}.
  return `Actúa como un experto en orientación vocacional y profesional, especializado en la Cuarta Revolución Industrial (Industria 4.0), inteligencia artificial, automatización y nuevas tecnologías emergentes.

A continuación te comparto el perfil de una persona que busca orientación sobre su futuro profesional:

- Nombre: ${nombre || 'No especificado'}
- Edad: ${edad || 'No especificada'}
- Nivel educativo: ${nivelEducativo || 'No especificado'}
- Habilidades: ${habilidades || 'No especificadas'}
- Intereses: ${intereses || 'No especificados'}
- Rasgos de personalidad: ${personalidad || 'No especificados'}
- Experiencia previa: ${experiencia || 'No especificada'}
- Capital disponible para emprender: ${capital || 'No especificado'}

Con base en esta información, realiza un análisis profesional completo, considerando el contexto de la Cuarta Revolución Industrial (automatización, inteligencia artificial, robótica, internet de las cosas, big data, y demás tecnologías disruptivas). Estructura tu respuesta con los siguientes apartados, usando títulos claros para cada uno:

1. Análisis del perfil: interpreta fortalezas, oportunidades y posibles limitaciones de la persona.
2. Profesiones recomendadas: sugiere profesiones u ocupaciones actuales y futuras acordes al perfil.
3. Emprendimientos recomendados: propone ideas de negocio o emprendimiento viables según el capital disponible y los intereses de la persona.
4. Tecnologías que debería aprender: lista tecnologías específicas relevantes para la Industria 4.0 (IA, automatización, IoT, análisis de datos, ciberseguridad, etc.).
5. Competencias de la Industria 4.0: describe las competencias transversales necesarias para adaptarse a este nuevo entorno laboral.
6. Habilidades a fortalecer: identifica habilidades blandas y técnicas que la persona debería desarrollar o mejorar.
7. Ruta de aprendizaje: propone un plan de aprendizaje paso a paso, con una duración estimada.
8. Cursos sugeridos: recomienda cursos, certificaciones o plataformas educativas concretas.
9. Salario estimado: da un rango salarial aproximado para las profesiones u ocupaciones recomendadas (indica la moneda o el contexto si es posible).
10. Conclusión y recomendaciones: cierra con un resumen práctico y motivador, con los próximos pasos a seguir.

Por favor, responde de forma clara, organizada, con lenguaje cercano y profesional, usando encabezados para cada sección.`
}
