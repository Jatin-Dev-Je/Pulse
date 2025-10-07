import { useCallback, useState } from "react";
import type { PDFDocument } from "@/types/pdf";

type PDFState = {
  activeDocument: PDFDocument | null;
  recentDocuments: PDFDocument[];
};

const EMPTY_STATE: PDFState = {
  activeDocument: null,
  recentDocuments: [],
};

export function usePDF() {
  const [state, setState] = useState<PDFState>(EMPTY_STATE);

  const openDocument = useCallback((document: PDFDocument) => {
    setState((prev) => ({
      activeDocument: document,
      recentDocuments: [document, ...prev.recentDocuments.filter((item) => item.id !== document.id)].slice(0, 10),
    }));
  }, []);

  const clearHistory = useCallback(() => {
    setState((prev) => ({ ...prev, recentDocuments: [] }));
  }, []);

  return {
    ...state,
    openDocument,
    clearHistory,
  };
}
