import { useState } from "react";

import Header from "./components/Header";
import IntroSection from "./components/IntroSection";
import ProfileForm from "./components/ProfileForm";
import PromptResult from "./components/PromptResult";

import { extraerTextoPDF } from "./services/pdfService";

export default function App() {

  const [textoPDF, setTextoPDF] = useState("");
  const [cargando, setCargando] = useState(false);

  async function analizarPDF(archivo) {

    try {

      setCargando(true);

      const texto = await extraerTextoPDF(archivo);

      setTextoPDF(texto);

      setTimeout(() => {

        const resultado = document.getElementById("resultado-prompt");

        if (resultado) {

          resultado.scrollIntoView({
            behavior: "smooth",
          });

        }

      }, 200);

    } catch (e) {

      console.error(e);

      alert("No fue posible leer el PDF.");

    } finally {

      setCargando(false);

    }

  }

  return (

    <div className="app">

      <Header />

      <main className="main-content">

        <IntroSection />

        <ProfileForm
          onSubmit={analizarPDF}
        />

        {cargando && (

          <div
            style={{
              marginTop: 30,
              textAlign: "center",
              fontSize: 20,
            }}
          >
            Analizando hoja de vida...
          </div>

        )}

        {textoPDF && (

          <div id="resultado-prompt">

            <PromptResult
              pdfText={textoPDF}
            />

          </div>

        )}

      </main>

      <footer className="footer">
        <p>
          Career AI 4.0 · Herramienta educativa de orientación profesional
        </p>
      </footer>

    </div>

  );

}