import type { PDFDocument } from "@/types/pdf";

export function extractHighlights(document: PDFDocument) {
  // Placeholder implementation. Replace with real PDF parsing logic.
  return [
    {
      id: `${document.id}-highlight-1`,
      text: "Highlighted text placeholder",
      page: 1,
    },
  ];
}

export function summarizeDocument(document: PDFDocument) {
  return `Summary placeholder for ${document.name}`;
}
