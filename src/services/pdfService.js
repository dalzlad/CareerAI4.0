import * as pdfjsLib from "pdfjs-dist";

// Configura el worker de PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export async function extraerTextoPDF(file) {
  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
  }).promise;

  let texto = "";

  for (let pagina = 1; pagina <= pdf.numPages; pagina++) {
    const page = await pdf.getPage(pagina);

    const content = await page.getTextContent();

    const paginaTexto = content.items
      .map((item) => item.str)
      .join(" ");

    texto += paginaTexto + "\n\n";
  }

  return texto;
}