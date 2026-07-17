import { useState } from "react";

export default function ProfileForm({ onSubmit }) {
  const [archivo, setArchivo] = useState(null);

  function handleArchivo(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Solo se permiten archivos PDF.");
      return;
    }

    setArchivo(file);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!archivo) {
      alert("Selecciona una hoja de vida en PDF.");
      return;
    }

    onSubmit(archivo);
  }

  return (
    <section className="card">
      <h2>Analiza tu hoja de vida</h2>

      <p>
        Sube tu hoja de vida en formato PDF y la Inteligencia Artificial
        analizará tu perfil profesional para recomendarte las profesiones
        y oportunidades más adecuadas.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-field">

          <label htmlFor="pdf">
            Hoja de vida (PDF)
          </label>

          <input
            id="pdf"
            type="file"
            accept=".pdf"
            onChange={handleArchivo}
          />

        </div>

        {archivo && (
          <p style={{ marginTop: 15 }}>
            📄 {archivo.name}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          style={{ marginTop: 20 }}
        >
          Analizar hoja de vida
        </button>
      </form>
    </section>
  );
}