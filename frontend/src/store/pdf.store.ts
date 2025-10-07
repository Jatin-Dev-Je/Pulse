import type { PDFDocument } from "@/types/pdf";

export type PDFStoreState = {
  activeDocument: PDFDocument | null;
  recentDocuments: PDFDocument[];
};

const state: PDFStoreState = {
  activeDocument: null,
  recentDocuments: [],
};

export function getPDFState() {
  return state;
}

export function setActiveDocument(document: PDFDocument | null) {
  state.activeDocument = document;

  if (!document) {
    return;
  }

  state.recentDocuments = [document, ...state.recentDocuments.filter((item) => item.id !== document.id)].slice(0, 10);
}

export function clearRecentDocuments() {
  state.recentDocuments = [];
}
