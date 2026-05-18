import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export async function parseEngineeringPDF(file) {
  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
  }).promise;

  let fullText = "";

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);

    const textContent = await page.getTextContent();

    const pageText = textContent.items
      .map((item) => item.str)
      .join(" ");

    fullText += `\n${pageText}`;
  }

  return extractEngineeringRows(fullText);
}

function extractEngineeringRows(text) {
  const lines = text.split("\n");

  const rows = [];

  for (const line of lines) {
    const match = line.match(
      /(\\d+)\\s+(\\d+)\\s+(\\d+\\.?\\d*)\\s+(\\d+\\.?\\d*)\\s+(\\d+\\.?\\d*)/
    );

    if (match) {
      rows.push({
        ordinate: Number(match[1]),
        chainage: Number(match[2]),
        egl: Number(match[3]),
        fl: Number(match[4]),
        depth: Number(match[5]),
      });
    }
  }

  return rows;
}